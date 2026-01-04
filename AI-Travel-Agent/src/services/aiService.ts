import { WeatherData, ForecastData, calculateWeatherScore, getWeatherCondition, getWeatherAnalysis } from './weatherService';
import { getWeatherAppropriateSightseeing, getSightseeingLocations } from './sightseeingService';
import { ENV } from '../config/env';

const OPENROUTER_API_KEY = ENV.OPENROUTER_API_KEY;
const OPENROUTER_BASE_URL = ENV.OPENROUTER_BASE_URL;

export interface TravelQuery {
  query: string;
  budget: number;
  dateOption: 'today' | 'weekend' | 'custom';
  location?: string;
}

export interface AITravelResponse {
  answer: string;
  weatherScore: number;
  rainProbability: number;
  safetyLevel: 'safe' | 'caution' | 'warning';
  safetyMessage: string;
  budgetBreakdown: {
    total: number;
    transport: number;
    accommodation: number;
    food: number;
    activities: number;
    miscellaneous: number;
  };
  reasoning: Array<{
    icon: 'weather' | 'season' | 'temperature' | 'humidity' | 'wind' | 'rain';
    text: string;
  }>;
  destinations: Array<{
    name: string;
    weatherSummary: string;
    weatherType: 'sunny' | 'cloudy' | 'rainy' | 'partly-cloudy' | 'snow' | 'windy';
    bestActivity: string;
    temperature: string;
    budget: string;
    safetyNote: string;
  }>;
  sightseeingLocations?: Array<{
    name: string;
    type: string;
    description: string;
    bestTime: string;
    entryFee: string;
    duration: string;
    weatherSuitability: 'excellent' | 'good' | 'fair' | 'poor';
  }>;
  alternatives?: Array<{
    name: string;
    reason: string;
    budget: string;
  }>;
  bestTimeAdvice?: string;
}

const createTravelPrompt = (
  query: TravelQuery,
  weatherData: WeatherData,
  forecastData: ForecastData[]
): string => {
  const weatherScore = calculateWeatherScore(weatherData, forecastData);
  const weatherCondition = getWeatherCondition(weatherData);
  const weatherAnalysis = getWeatherAnalysis(weatherData);
  const sightseeingLocations = getWeatherAppropriateSightseeing(
    weatherData.location,
    weatherData.weatherMain,
    weatherData.temperature,
    weatherData.rainProbability
  );
  
  return `You are an AI-powered Weather-Aware Travel Assistant for India. Act like a friendly professional travel agent who is grounded in weather and safety data.

USER QUERY: "${query.query}"
BUDGET LIMIT: ₹${query.budget}
DATE PREFERENCE: ${query.dateOption}

CURRENT WEATHER DATA FOR ${weatherData.location}:
- Temperature: ${weatherData.temperature}°C (feels like ${weatherData.feelsLike}°C)
- Condition: ${weatherData.description}
- Weather Main: ${weatherData.weatherMain}
- Humidity: ${weatherData.humidity}%
- Wind Speed: ${weatherData.windSpeed} m/s (${(weatherData.windSpeed * 3.6).toFixed(1)} km/h)
- Rain Probability: ${weatherData.rainProbability}%
- Pressure: ${weatherData.pressure} hPa
- Visibility: ${weatherData.visibility} km

WEATHER ANALYSIS:
- Overall Score: ${weatherScore}/100 (${weatherCondition.category})
- Temperature Assessment: ${weatherAnalysis.temperature}
- Comfort Level: ${weatherAnalysis.comfort}
- Recommended Activities: ${weatherAnalysis.activities.join(', ') || 'Indoor activities recommended'}
- Weather Warnings: ${weatherAnalysis.warnings.join(', ') || 'No specific warnings'}

5-DAY FORECAST:
${forecastData.map((day, index) => 
  `Day ${index + 1} (${day.date}): ${day.temperature.min}-${day.temperature.max}°C, ${day.description}, ${day.weatherMain}, Humidity: ${day.humidity}%, Wind: ${day.windSpeed.toFixed(1)} m/s, Rain: ${day.rainProbability}%`
).join('\n')}

AVAILABLE SIGHTSEEING LOCATIONS IN ${weatherData.location.toUpperCase()}:
${sightseeingLocations.length > 0 ? sightseeingLocations.map(loc => 
  `- ${loc.name} (${loc.type}): ${loc.description} | Best Time: ${loc.bestTime} | Entry: ${loc.entryFee} | Duration: ${loc.duration} | Weather Dependency: ${loc.weatherDependency}`
).join('\n') : 'No specific sightseeing data available for this location'}

INSTRUCTIONS:
1. Use the calculated weather score (${weatherScore}) and rain probability (${weatherData.rainProbability}%) in your response
2. Analyze the user's query to understand their travel intent and match it with weather conditions
3. Include specific sightseeing locations from the database that are suitable for current weather
4. Be honest about weather conditions - mention rain probability clearly
5. Respect the strict budget constraint of ₹${query.budget} - NEVER exceed this
6. Provide weather-appropriate activity suggestions
7. Consider the forecast for multi-day trips
8. Include safety considerations based on weather conditions

WEATHER-SPECIFIC GUIDANCE:
- Rain Probability > 60%: Recommend indoor attractions, carry umbrella, waterproof gear
- Rain Probability 30-60%: Mention possibility of rain, suggest backup indoor plans
- Rain Probability < 30%: Good for outdoor activities
- Temperature > 35°C: Recommend early morning/evening activities, hydration, indoor attractions
- Temperature < 10°C: Recommend warm clothing, indoor activities, hot beverages
- If raining: Recommend indoor attractions, waterproof gear, covered activities
- If windy (>30 km/h): Warn about strong winds, recommend sheltered activities
- If humid (>80%): Mention discomfort, recommend air-conditioned spaces
- If clear/sunny: Recommend outdoor activities, sightseeing, photography

RESPONSE FORMAT (JSON):
{
  "answer": "Friendly greeting + honest weather assessment including rain probability + travel suitability + practical advice (3-4 sentences)",
  "weatherScore": ${weatherScore},
  "rainProbability": ${weatherData.rainProbability},
  "safetyLevel": "<safe|caution|warning based on weather conditions>",
  "safetyMessage": "<weather-specific safety message including rain info>",
  "budgetBreakdown": {
    "total": <number less than ${query.budget}>,
    "transport": <number>,
    "accommodation": <number>,
    "food": <number>,
    "activities": <number>,
    "miscellaneous": <number>
  },
  "reasoning": [
    {"icon": "weather", "text": "Current weather: ${weatherData.description} with ${weatherCondition.category} conditions"},
    {"icon": "rain", "text": "Rain probability: ${weatherData.rainProbability}% - ${weatherData.rainProbability > 60 ? 'high chance of rain, carry umbrella' : weatherData.rainProbability > 30 ? 'moderate chance of rain, be prepared' : 'low chance of rain, good for outdoor activities'}"},
    {"icon": "temperature", "text": "${weatherAnalysis.temperature} - ${weatherData.temperature < 18 ? 'cool weather, pack warm clothes' : weatherData.temperature > 32 ? 'hot weather, stay hydrated' : 'pleasant temperature for activities'}"},
    {"icon": "humidity", "text": "Humidity at ${weatherData.humidity}% - ${weatherAnalysis.comfort}"}
  ],
  "destinations": [
    {
      "name": "<destination name appropriate for current weather>",
      "weatherSummary": "<honest weather description including rain probability>",
      "weatherType": "<sunny|cloudy|rainy|partly-cloudy|snow|windy based on actual conditions>",
      "bestActivity": "<weather-appropriate activity>",
      "temperature": "${weatherData.temperature}°C",
      "budget": "<realistic cost estimate>",
      "safetyNote": "<weather-specific safety note including rain warnings>"
    }
  ],
  "sightseeingLocations": [
    {
      "name": "<location name from database>",
      "type": "<location type>",
      "description": "<location description>",
      "bestTime": "<best visiting time>",
      "entryFee": "<entry fee>",
      "duration": "<visit duration>",
      "weatherSuitability": "<excellent|good|fair|poor based on current weather>"
    }
  ],
  "alternatives": [
    {
      "name": "<alternative destination with better weather if current is poor>",
      "reason": "<weather-based reason for alternative>",
      "budget": "<cost estimate>"
    }
  ],
  "bestTimeAdvice": "<season-specific advice for this region based on weather patterns>"
}

CRITICAL REQUIREMENTS:
- Use EXACTLY ${weatherScore} as the weatherScore value
- Use EXACTLY ${weatherData.rainProbability} as the rainProbability value
- Include specific sightseeing locations from the provided database
- Be honest about weather conditions and rain probability
- Match weatherType to actual conditions: ${weatherData.weatherMain}
- Include rain warnings if probability > 30%
- Budget must be realistic for Indian travel and never exceed ₹${query.budget}
- Provide weather-appropriate activity suggestions

Respond with valid JSON only.`;
};

export const generateTravelRecommendation = async (
  query: TravelQuery,
  weatherData: WeatherData,
  forecastData: ForecastData[]
): Promise<AITravelResponse> => {
  try {
    const prompt = createTravelPrompt(query, weatherData, forecastData);
    
    const response = await fetch(OPENROUTER_BASE_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Weather-Aware Travel Assistant'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    // Parse the JSON response
    try {
      const parsedResponse = JSON.parse(aiResponse);
      return parsedResponse as AITravelResponse;
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      console.log('Raw AI response:', aiResponse);
      
      // Fallback response if parsing fails
      return createFallbackResponse(query, weatherData);
    }
  } catch (error) {
    console.error('Error generating travel recommendation:', error);
    return createFallbackResponse(query, weatherData);
  }
};

// Fallback response when AI service fails
const createFallbackResponse = (query: TravelQuery, weatherData: WeatherData): AITravelResponse => {
  const weatherScore = calculateWeatherScore(weatherData);
  const weatherCondition = getWeatherCondition(weatherData);
  const weatherAnalysis = getWeatherAnalysis(weatherData);
  const sightseeingLocations = getWeatherAppropriateSightseeing(
    weatherData.location,
    weatherData.weatherMain,
    weatherData.temperature,
    weatherData.rainProbability
  );
  
  const isGoodWeather = weatherScore >= 60;
  const isSafeWeather = weatherScore >= 40;
  
  return {
    answer: `Based on current weather conditions in ${weatherData.location}, I can help you plan your trip within your ₹${query.budget} budget. The weather shows ${weatherData.description} with ${weatherData.temperature}°C temperature and ${weatherData.rainProbability}% chance of rain (${weatherCondition.category} conditions). ${isGoodWeather ? 'Conditions look favorable for travel!' : isSafeWeather ? 'Weather conditions are manageable with proper planning.' : 'Weather conditions may require indoor activities or postponing outdoor plans.'}`,
    weatherScore: weatherScore,
    rainProbability: weatherData.rainProbability,
    safetyLevel: weatherScore >= 60 ? 'safe' : weatherScore >= 40 ? 'caution' : 'warning',
    safetyMessage: weatherScore >= 60 ? 'Good weather conditions for travel' : weatherScore >= 40 ? 'Monitor weather conditions and plan accordingly' : 'Poor weather conditions, consider indoor activities',
    budgetBreakdown: {
      total: Math.min(query.budget - 500, Math.floor(query.budget * 0.9)),
      transport: Math.floor(query.budget * 0.35),
      accommodation: Math.floor(query.budget * 0.25),
      food: Math.floor(query.budget * 0.15),
      activities: Math.floor(query.budget * 0.15),
      miscellaneous: Math.floor(query.budget * 0.1)
    },
    reasoning: [
      { icon: 'weather', text: `Current weather: ${weatherData.description} with ${weatherCondition.category} conditions (${weatherScore}/100)` },
      { icon: 'rain', text: `Rain probability: ${weatherData.rainProbability}% - ${weatherData.rainProbability > 60 ? 'high chance of rain, carry umbrella' : weatherData.rainProbability > 30 ? 'moderate chance of rain, be prepared' : 'low chance of rain, good for outdoor activities'}` },
      { icon: 'temperature', text: weatherAnalysis.temperature },
      { icon: 'humidity', text: `Humidity at ${weatherData.humidity}% - ${weatherAnalysis.comfort}` }
    ],
    destinations: [
      {
        name: `${weatherData.location} Local Area`,
        weatherSummary: `${weatherData.description}, ${weatherData.temperature}°C, ${weatherData.rainProbability}% rain chance`,
        weatherType: getWeatherTypeFromMain(weatherData.weatherMain),
        bestActivity: weatherAnalysis.activities.length > 0 ? weatherAnalysis.activities[0] : (isGoodWeather ? 'Sightseeing and outdoor activities' : 'Indoor attractions and covered areas'),
        temperature: `${weatherData.temperature}°C`,
        budget: `₹${Math.floor(query.budget * 0.8)} for 2 days`,
        safetyNote: weatherAnalysis.warnings.length > 0 ? weatherAnalysis.warnings[0] : 'Check local weather updates regularly'
      }
    ],
    sightseeingLocations: sightseeingLocations.map(loc => ({
      name: loc.name,
      type: loc.type,
      description: loc.description,
      bestTime: loc.bestTime,
      entryFee: loc.entryFee,
      duration: loc.duration,
      weatherSuitability: weatherData.rainProbability > 60 && !loc.indoorAlternative ? 'poor' :
                         weatherScore >= 70 ? 'excellent' :
                         weatherScore >= 50 ? 'good' : 'fair'
    })),
    alternatives: weatherScore < 50 ? [
      {
        name: 'Indoor Attractions & Covered Areas',
        reason: 'Weather-independent options due to current conditions',
        budget: `₹${Math.floor(query.budget * 0.7)} for 2 days`
      }
    ] : [],
    bestTimeAdvice: 'October to March generally offers the most comfortable weather for travel in most parts of India.'
  };
};

const getWeatherTypeFromMain = (weatherMain: string): 'sunny' | 'cloudy' | 'rainy' | 'partly-cloudy' | 'snow' | 'windy' => {
  switch (weatherMain.toLowerCase()) {
    case 'clear': return 'sunny';
    case 'clouds': return 'partly-cloudy';
    case 'rain': case 'drizzle': return 'rainy';
    case 'snow': return 'snow';
    case 'thunderstorm': return 'rainy';
    default: return 'cloudy';
  }
};