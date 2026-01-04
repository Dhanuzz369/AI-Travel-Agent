import { ENV } from '../config/env';

const OPENWEATHER_API_KEY = ENV.OPENWEATHER_API_KEY;
const OPENWEATHER_BASE_URL = ENV.OPENWEATHER_BASE_URL;

export interface WeatherData {
  location: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  uvIndex?: number;
  feelsLike: number;
  weatherMain: string;
  rainProbability: number; // Percentage chance of rain
  coordinates: {
    lat: number;
    lon: number;
  };
}

export interface ForecastData {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  description: string;
  weatherMain: string;
  humidity: number;
  windSpeed: number;
  rainProbability: number; // Percentage chance of rain
}

// Get coordinates for a city name
export const getCoordinates = async (cityName: string): Promise<{ lat: number; lon: number; name: string }> => {
  try {
    const response = await fetch(
      `${OPENWEATHER_BASE_URL}/weather?q=${encodeURIComponent(cityName)},IN&appid=${OPENWEATHER_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`City not found: ${cityName}`);
    }
    
    const data = await response.json();
    return {
      lat: data.coord.lat,
      lon: data.coord.lon,
      name: data.name
    };
  } catch (error) {
    console.error('Error getting coordinates:', error);
    throw new Error(`Unable to find location: ${cityName}`);
  }
};

// Get current weather data
export const getCurrentWeather = async (cityName: string): Promise<WeatherData> => {
  try {
    const response = await fetch(
      `${OPENWEATHER_BASE_URL}/weather?q=${encodeURIComponent(cityName)},IN&appid=${OPENWEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather data not available for: ${cityName}`);
    }
    
    const data = await response.json();
    
    // Calculate rain probability based on weather conditions and humidity
    let rainProbability = 0;
    const weatherMain = data.weather[0].main.toLowerCase();
    const humidity = data.main.humidity;
    
    if (weatherMain === 'rain' || weatherMain === 'drizzle') {
      rainProbability = 85 + Math.min(15, (humidity - 70) / 2); // 85-100% for rain
    } else if (weatherMain === 'thunderstorm') {
      rainProbability = 90 + Math.min(10, (humidity - 80) / 2); // 90-100% for thunderstorm
    } else if (weatherMain === 'clouds') {
      if (data.weather[0].description.includes('overcast')) {
        rainProbability = Math.max(0, Math.min(60, (humidity - 60) * 1.5)); // 0-60% for overcast
      } else {
        rainProbability = Math.max(0, Math.min(30, (humidity - 70) * 2)); // 0-30% for clouds
      }
    } else if (weatherMain === 'clear') {
      rainProbability = Math.max(0, Math.min(10, (humidity - 80) * 0.5)); // 0-10% for clear
    } else {
      rainProbability = Math.max(0, Math.min(40, (humidity - 65) * 1.2)); // 0-40% for other conditions
    }
    
    return {
      location: data.name,
      temperature: Math.round(data.main.temp),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility ? data.visibility / 1000 : 10, // Convert to km
      feelsLike: Math.round(data.main.feels_like),
      weatherMain: weatherMain,
      rainProbability: Math.round(Math.max(0, Math.min(100, rainProbability))),
      coordinates: {
        lat: data.coord.lat,
        lon: data.coord.lon
      }
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw new Error(`Unable to get weather data for: ${cityName}`);
  }
};

// Get 5-day forecast
export const getForecast = async (cityName: string): Promise<ForecastData[]> => {
  try {
    const response = await fetch(
      `${OPENWEATHER_BASE_URL}/forecast?q=${encodeURIComponent(cityName)},IN&appid=${OPENWEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Forecast data not available for: ${cityName}`);
    }
    
    const data = await response.json();
    
    // Group by date and get daily data
    const dailyData: { [key: string]: any[] } = {};
    
    data.list.forEach((item: any) => {
      const date = item.dt_txt.split(' ')[0];
      if (!dailyData[date]) {
        dailyData[date] = [];
      }
      dailyData[date].push(item);
    });
    
    return Object.entries(dailyData).slice(0, 5).map(([date, items]) => {
      const temps = items.map(item => item.main.temp);
      const descriptions = items.map(item => item.weather[0].description);
      const weatherMains = items.map(item => item.weather[0].main);
      const humidities = items.map(item => item.main.humidity);
      const windSpeeds = items.map(item => item.wind.speed);
      
      // Calculate rain probability for the day
      const avgHumidity = Math.round(humidities.reduce((a, b) => a + b, 0) / humidities.length);
      const mainWeather = weatherMains[0].toLowerCase();
      
      let rainProbability = 0;
      if (mainWeather === 'rain' || mainWeather === 'drizzle') {
        rainProbability = 80 + Math.min(20, (avgHumidity - 70) / 1.5);
      } else if (mainWeather === 'thunderstorm') {
        rainProbability = 85 + Math.min(15, (avgHumidity - 75) / 1.5);
      } else if (mainWeather === 'clouds') {
        rainProbability = Math.max(0, Math.min(50, (avgHumidity - 65) * 1.2));
      } else if (mainWeather === 'clear') {
        rainProbability = Math.max(0, Math.min(15, (avgHumidity - 75) * 0.8));
      } else {
        rainProbability = Math.max(0, Math.min(35, (avgHumidity - 70) * 1.0));
      }
      
      return {
        date,
        temperature: {
          min: Math.round(Math.min(...temps)),
          max: Math.round(Math.max(...temps))
        },
        description: descriptions[0], // Use first description of the day
        weatherMain: mainWeather,
        humidity: avgHumidity,
        windSpeed: windSpeeds.reduce((a, b) => a + b, 0) / windSpeeds.length,
        rainProbability: Math.round(Math.max(0, Math.min(100, rainProbability)))
      };
    });
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw new Error(`Unable to get forecast data for: ${cityName}`);
  }
};

// Calculate weather score based on various factors
export const calculateWeatherScore = (weather: WeatherData, forecast?: ForecastData[]): number => {
  let score = 30; // Base score
  
  // Temperature scoring (ideal range 18-28°C for travel)
  const temp = weather.temperature;
  if (temp >= 18 && temp <= 28) {
    score += 30; // Perfect temperature
  } else if (temp >= 15 && temp <= 32) {
    score += 20; // Good temperature
  } else if (temp >= 10 && temp <= 35) {
    score += 10; // Acceptable temperature
  } else if (temp >= 5 && temp <= 40) {
    score += 0; // Challenging but manageable
  } else if (temp < 5) {
    score -= 20; // Very cold
  } else if (temp > 40) {
    score -= 25; // Very hot
  }
  
  // Weather condition scoring
  switch (weather.weatherMain.toLowerCase()) {
    case 'clear':
      score += 25; // Perfect for travel
      break;
    case 'clouds':
      if (weather.description.includes('few') || weather.description.includes('scattered')) {
        score += 20; // Light clouds are good
      } else if (weather.description.includes('broken') || weather.description.includes('overcast')) {
        score += 10; // Overcast but okay
      } else {
        score += 15; // General cloudy
      }
      break;
    case 'rain':
      if (weather.description.includes('light')) {
        score -= 10; // Light rain manageable
      } else if (weather.description.includes('heavy')) {
        score -= 30; // Heavy rain problematic
      } else {
        score -= 20; // Moderate rain
      }
      break;
    case 'drizzle':
      score -= 5; // Light drizzle is manageable
      break;
    case 'thunderstorm':
      score -= 35; // Dangerous for travel
      break;
    case 'snow':
      score -= 15; // Can be beautiful but challenging
      break;
    case 'mist':
    case 'fog':
    case 'haze':
      score -= 15; // Reduces visibility
      break;
    case 'dust':
    case 'sand':
      score -= 25; // Poor air quality
      break;
    default:
      score += 5; // Unknown but assume neutral
  }
  
  // Humidity scoring (ideal range 40-65%)
  const humidity = weather.humidity;
  if (humidity >= 40 && humidity <= 65) {
    score += 15; // Comfortable humidity
  } else if (humidity >= 30 && humidity <= 75) {
    score += 10; // Acceptable humidity
  } else if (humidity > 85) {
    score -= 15; // Very humid, uncomfortable
  } else if (humidity < 25) {
    score -= 10; // Very dry
  }
  
  // Wind speed scoring (convert m/s to km/h: multiply by 3.6)
  const windKmh = weather.windSpeed * 3.6;
  if (windKmh < 10) {
    score += 10; // Calm, perfect for travel
  } else if (windKmh < 20) {
    score += 5; // Light breeze, pleasant
  } else if (windKmh < 30) {
    score += 0; // Moderate wind, acceptable
  } else if (windKmh < 50) {
    score -= 10; // Strong wind, challenging
  } else {
    score -= 20; // Very strong wind, dangerous
  }
  
  // Feels like temperature adjustment
  const feelsLikeDiff = Math.abs(weather.feelsLike - weather.temperature);
  if (feelsLikeDiff > 5) {
    score -= 5; // Significant difference between actual and feels like
  }
  
  // Forecast consideration (if available)
  if (forecast && forecast.length > 0) {
    const nextDayForecast = forecast[0];
    if (nextDayForecast.weatherMain.includes('rain') || nextDayForecast.weatherMain.includes('thunderstorm')) {
      score -= 10; // Rain expected tomorrow
    }
    
    // Temperature stability
    const tempRange = nextDayForecast.temperature.max - nextDayForecast.temperature.min;
    if (tempRange > 15) {
      score -= 5; // Large temperature variation
    }
  }
  
  // Ensure score is between 0 and 100
  return Math.max(0, Math.min(100, Math.round(score)));
};

// Get weather condition category for better understanding
export const getWeatherCondition = (weather: WeatherData): {
  category: 'excellent' | 'good' | 'fair' | 'poor' | 'dangerous';
  description: string;
} => {
  const score = calculateWeatherScore(weather);
  
  if (score >= 80) {
    return {
      category: 'excellent',
      description: 'Perfect weather conditions for travel and outdoor activities'
    };
  } else if (score >= 65) {
    return {
      category: 'good', 
      description: 'Good weather conditions, suitable for most travel activities'
    };
  } else if (score >= 45) {
    return {
      category: 'fair',
      description: 'Fair weather conditions, some activities may be affected'
    };
  } else if (score >= 25) {
    return {
      category: 'poor',
      description: 'Poor weather conditions, consider indoor activities or postponing'
    };
  } else {
    return {
      category: 'dangerous',
      description: 'Dangerous weather conditions, travel not recommended'
    };
  }
};

// Get detailed weather analysis
export const getWeatherAnalysis = (weather: WeatherData): {
  temperature: string;
  condition: string;
  comfort: string;
  activities: string[];
  warnings: string[];
} => {
  const temp = weather.temperature;
  const humidity = weather.humidity;
  const windKmh = weather.windSpeed * 3.6;
  
  // Temperature analysis
  let temperatureDesc = '';
  if (temp < 10) temperatureDesc = 'Very cold';
  else if (temp < 18) temperatureDesc = 'Cool';
  else if (temp < 25) temperatureDesc = 'Pleasant';
  else if (temp < 32) temperatureDesc = 'Warm';
  else if (temp < 38) temperatureDesc = 'Hot';
  else temperatureDesc = 'Very hot';
  
  // Condition analysis
  let conditionDesc = weather.description;
  
  // Comfort analysis
  let comfortDesc = '';
  if (humidity > 80) comfortDesc = 'Very humid and uncomfortable';
  else if (humidity > 70) comfortDesc = 'Humid but manageable';
  else if (humidity > 60) comfortDesc = 'Slightly humid';
  else if (humidity > 40) comfortDesc = 'Comfortable humidity levels';
  else comfortDesc = 'Dry air conditions';
  
  // Activity recommendations
  const activities: string[] = [];
  const warnings: string[] = [];
  
  if (weather.weatherMain === 'clear' && temp >= 18 && temp <= 30) {
    activities.push('Sightseeing', 'Photography', 'Outdoor dining', 'Walking tours');
  }
  
  if (weather.weatherMain === 'rain') {
    activities.push('Indoor museums', 'Shopping malls', 'Cultural centers');
    warnings.push('Carry umbrella and waterproof clothing');
  }
  
  if (temp > 35) {
    activities.push('Early morning activities', 'Indoor attractions', 'Swimming');
    warnings.push('Stay hydrated and avoid midday sun');
  }
  
  if (temp < 10) {
    activities.push('Indoor attractions', 'Hot beverages', 'Warm clothing shopping');
    warnings.push('Dress warmly in layers');
  }
  
  if (windKmh > 30) {
    warnings.push('Strong winds expected, secure loose items');
  }
  
  if (humidity > 85) {
    warnings.push('High humidity may cause discomfort');
  }
  
  return {
    temperature: `${temperatureDesc} (${temp}°C, feels like ${weather.feelsLike}°C)`,
    condition: conditionDesc,
    comfort: comfortDesc,
    activities,
    warnings
  };
};

// Determine weather type for icons
export const getWeatherType = (weatherMain: string): "sunny" | "cloudy" | "rainy" | "partly-cloudy" | "snow" | "windy" => {
  switch (weatherMain.toLowerCase()) {
    case 'clear':
      return 'sunny';
    case 'clouds':
      return 'partly-cloudy';
    case 'rain':
    case 'drizzle':
      return 'rainy';
    case 'snow':
      return 'snow';
    case 'thunderstorm':
      return 'rainy';
    case 'mist':
    case 'fog':
    case 'haze':
      return 'cloudy';
    default:
      return 'partly-cloudy';
  }
};