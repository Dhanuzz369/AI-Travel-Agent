// Comprehensive sightseeing locations database for India
export interface SightseeingLocation {
  name: string;
  type: 'historical' | 'religious' | 'natural' | 'cultural' | 'adventure' | 'beach' | 'hill_station' | 'wildlife' | 'modern';
  description: string;
  bestTime: string;
  entryFee: string;
  duration: string;
  weatherDependency: 'high' | 'medium' | 'low'; // How much weather affects the experience
  indoorAlternative?: boolean;
}

// Sightseeing locations by city
const SIGHTSEEING_DATABASE: { [city: string]: SightseeingLocation[] } = {
  // Rajasthan
  'jaipur': [
    {
      name: 'Amber Fort (Amer Fort)',
      type: 'historical',
      description: 'Magnificent hilltop fort with stunning architecture and elephant rides',
      bestTime: 'Early morning or evening',
      entryFee: '₹100-500',
      duration: '2-3 hours',
      weatherDependency: 'high'
    },
    {
      name: 'City Palace',
      type: 'historical',
      description: 'Royal palace complex with museums and courtyards',
      bestTime: 'Morning hours',
      entryFee: '₹300-700',
      duration: '2-3 hours',
      weatherDependency: 'medium',
      indoorAlternative: true
    },
    {
      name: 'Hawa Mahal (Palace of Winds)',
      type: 'historical',
      description: 'Iconic pink sandstone palace with intricate lattice work',
      bestTime: 'Morning for best photos',
      entryFee: '₹50-200',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Jantar Mantar',
      type: 'historical',
      description: 'UNESCO World Heritage astronomical observatory',
      bestTime: 'Morning or evening',
      entryFee: '₹50-200',
      duration: '1-2 hours',
      weatherDependency: 'high'
    },
    {
      name: 'Nahargarh Fort',
      type: 'historical',
      description: 'Hilltop fort offering panoramic city views',
      bestTime: 'Sunset time',
      entryFee: '₹30-100',
      duration: '2-3 hours',
      weatherDependency: 'high'
    }
  ],
  
  'udaipur': [
    {
      name: 'City Palace Udaipur',
      type: 'historical',
      description: 'Magnificent palace complex overlooking Lake Pichola',
      bestTime: 'Morning hours',
      entryFee: '₹300-600',
      duration: '3-4 hours',
      weatherDependency: 'medium',
      indoorAlternative: true
    },
    {
      name: 'Lake Pichola Boat Ride',
      type: 'natural',
      description: 'Scenic boat ride with views of palaces and ghats',
      bestTime: 'Sunset time',
      entryFee: '₹400-800',
      duration: '1-2 hours',
      weatherDependency: 'high'
    },
    {
      name: 'Jagdish Temple',
      type: 'religious',
      description: 'Beautiful Indo-Aryan temple dedicated to Lord Vishnu',
      bestTime: 'Early morning or evening',
      entryFee: 'Free',
      duration: '1 hour',
      weatherDependency: 'low',
      indoorAlternative: true
    },
    {
      name: 'Saheliyon Ki Bari',
      type: 'cultural',
      description: 'Historic garden with fountains, lotus pools, and marble pavilions',
      bestTime: 'Morning or evening',
      entryFee: '₹30-100',
      duration: '1-2 hours',
      weatherDependency: 'high'
    }
  ],
  
  'jodhpur': [
    {
      name: 'Mehrangarh Fort',
      type: 'historical',
      description: 'One of India\'s largest forts with museum and city views',
      bestTime: 'Morning or evening',
      entryFee: '₹100-600',
      duration: '3-4 hours',
      weatherDependency: 'medium',
      indoorAlternative: true
    },
    {
      name: 'Jaswant Thada',
      type: 'historical',
      description: 'Beautiful white marble memorial with intricate carvings',
      bestTime: 'Morning hours',
      entryFee: '₹30-100',
      duration: '1 hour',
      weatherDependency: 'medium'
    },
    {
      name: 'Blue City Walking Tour',
      type: 'cultural',
      description: 'Explore the famous blue-painted houses of old city',
      bestTime: 'Early morning or evening',
      entryFee: '₹200-500',
      duration: '2-3 hours',
      weatherDependency: 'high'
    }
  ],
  
  // Goa
  'goa': [
    {
      name: 'Baga Beach',
      type: 'beach',
      description: 'Popular beach with water sports and nightlife',
      bestTime: 'Morning or evening',
      entryFee: 'Free',
      duration: '3-4 hours',
      weatherDependency: 'high'
    },
    {
      name: 'Basilica of Bom Jesus',
      type: 'religious',
      description: 'UNESCO World Heritage church with St. Francis Xavier\'s remains',
      bestTime: 'Morning hours',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'low',
      indoorAlternative: true
    },
    {
      name: 'Fort Aguada',
      type: 'historical',
      description: '17th-century Portuguese fort with lighthouse and sea views',
      bestTime: 'Morning or evening',
      entryFee: '₹25-100',
      duration: '2-3 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Dudhsagar Waterfalls',
      type: 'natural',
      description: 'Spectacular four-tiered waterfall (best during monsoon)',
      bestTime: 'Monsoon season',
      entryFee: '₹30-200',
      duration: '4-6 hours',
      weatherDependency: 'high'
    }
  ],
  
  // Kerala
  'kochi': [
    {
      name: 'Chinese Fishing Nets',
      type: 'cultural',
      description: 'Iconic fishing nets at Fort Kochi waterfront',
      bestTime: 'Sunset time',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Mattancherry Palace',
      type: 'historical',
      description: 'Dutch Palace with beautiful murals and artifacts',
      bestTime: 'Morning hours',
      entryFee: '₹15-50',
      duration: '1-2 hours',
      weatherDependency: 'low',
      indoorAlternative: true
    },
    {
      name: 'St. Francis Church',
      type: 'religious',
      description: 'Oldest European church in India',
      bestTime: 'Morning hours',
      entryFee: 'Free',
      duration: '30 minutes',
      weatherDependency: 'low',
      indoorAlternative: true
    }
  ],
  
  'munnar': [
    {
      name: 'Tea Gardens',
      type: 'natural',
      description: 'Sprawling tea plantations with scenic mountain views',
      bestTime: 'Morning hours',
      entryFee: '₹50-200',
      duration: '2-4 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Eravikulam National Park',
      type: 'wildlife',
      description: 'Home to endangered Nilgiri Tahr and beautiful landscapes',
      bestTime: 'Morning hours',
      entryFee: '₹90-200',
      duration: '3-4 hours',
      weatherDependency: 'high'
    }
  ],
  
  // Himachal Pradesh
  'shimla': [
    {
      name: 'The Ridge',
      type: 'cultural',
      description: 'Open space in the heart of Shimla with mountain views',
      bestTime: 'Evening hours',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Mall Road',
      type: 'cultural',
      description: 'Famous shopping street with colonial architecture',
      bestTime: 'Evening hours',
      entryFee: 'Free',
      duration: '2-3 hours',
      weatherDependency: 'low'
    },
    {
      name: 'Jakhu Temple',
      type: 'religious',
      description: 'Hanuman temple at the highest peak of Shimla',
      bestTime: 'Morning hours',
      entryFee: 'Free',
      duration: '2-3 hours',
      weatherDependency: 'high'
    }
  ],
  
  'manali': [
    {
      name: 'Rohtang Pass',
      type: 'natural',
      description: 'High mountain pass with snow and adventure activities',
      bestTime: 'Morning hours (May-Oct)',
      entryFee: '₹50-500',
      duration: 'Full day',
      weatherDependency: 'high'
    },
    {
      name: 'Solang Valley',
      type: 'adventure',
      description: 'Adventure sports hub with paragliding and skiing',
      bestTime: 'Morning hours',
      entryFee: '₹500-2000',
      duration: '4-6 hours',
      weatherDependency: 'high'
    },
    {
      name: 'Hadimba Temple',
      type: 'religious',
      description: 'Ancient wooden temple in deodar forest',
      bestTime: 'Morning hours',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    }
  ],
  
  // Maharashtra
  'mumbai': [
    {
      name: 'Gateway of India',
      type: 'historical',
      description: 'Iconic arch monument overlooking Arabian Sea',
      bestTime: 'Evening hours',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Marine Drive',
      type: 'modern',
      description: 'Scenic waterfront promenade known as Queen\'s Necklace',
      bestTime: 'Evening hours',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Chhatrapati Shivaji Terminus',
      type: 'historical',
      description: 'UNESCO World Heritage Victorian Gothic railway station',
      bestTime: 'Morning hours',
      entryFee: 'Free',
      duration: '1 hour',
      weatherDependency: 'low',
      indoorAlternative: true
    },
    {
      name: 'Elephanta Caves',
      type: 'historical',
      description: 'Ancient rock-cut caves dedicated to Lord Shiva',
      bestTime: 'Morning hours',
      entryFee: '₹40-600',
      duration: '4-5 hours',
      weatherDependency: 'medium'
    }
  ],
  
  // Tamil Nadu
  'chennai': [
    {
      name: 'Marina Beach',
      type: 'beach',
      description: 'One of the longest urban beaches in the world',
      bestTime: 'Evening hours',
      entryFee: 'Free',
      duration: '2-3 hours',
      weatherDependency: 'high'
    },
    {
      name: 'Kapaleeshwarar Temple',
      type: 'religious',
      description: 'Ancient Dravidian temple dedicated to Lord Shiva',
      bestTime: 'Morning or evening',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'low',
      indoorAlternative: true
    },
    {
      name: 'Fort St. George',
      type: 'historical',
      description: 'First British fortress in India with museum',
      bestTime: 'Morning hours',
      entryFee: '₹15-200',
      duration: '2-3 hours',
      weatherDependency: 'medium',
      indoorAlternative: true
    }
  ],
  
  // Karnataka
  'bangalore': [
    {
      name: 'Lalbagh Botanical Garden',
      type: 'natural',
      description: 'Historic botanical garden with diverse flora',
      bestTime: 'Morning hours',
      entryFee: '₹30-100',
      duration: '2-3 hours',
      weatherDependency: 'medium'
    },
    {
      name: 'Bangalore Palace',
      type: 'historical',
      description: 'Tudor-style palace with beautiful architecture',
      bestTime: 'Morning hours',
      entryFee: '₹230-460',
      duration: '2-3 hours',
      weatherDependency: 'low',
      indoorAlternative: true
    },
    {
      name: 'Cubbon Park',
      type: 'natural',
      description: 'Large green space in the heart of the city',
      bestTime: 'Morning or evening',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'medium'
    }
  ],
  
  // West Bengal
  'kolkata': [
    {
      name: 'Victoria Memorial',
      type: 'historical',
      description: 'Magnificent white marble monument and museum',
      bestTime: 'Morning hours',
      entryFee: '₹30-500',
      duration: '2-3 hours',
      weatherDependency: 'medium',
      indoorAlternative: true
    },
    {
      name: 'Howrah Bridge',
      type: 'modern',
      description: 'Iconic cantilever bridge over Hooghly River',
      bestTime: 'Evening hours',
      entryFee: 'Free',
      duration: '1 hour',
      weatherDependency: 'medium'
    },
    {
      name: 'Dakshineswar Kali Temple',
      type: 'religious',
      description: 'Famous temple dedicated to Goddess Kali',
      bestTime: 'Morning or evening',
      entryFee: 'Free',
      duration: '1-2 hours',
      weatherDependency: 'low',
      indoorAlternative: true
    }
  ]
};

// Get sightseeing locations for a city
export const getSightseeingLocations = (cityName: string): SightseeingLocation[] => {
  const normalizedCity = cityName.toLowerCase();
  return SIGHTSEEING_DATABASE[normalizedCity] || [];
};

// Get weather-appropriate sightseeing suggestions
export const getWeatherAppropriateSightseeing = (
  cityName: string,
  weatherMain: string,
  temperature: number,
  rainProbability: number
): SightseeingLocation[] => {
  const allLocations = getSightseeingLocations(cityName);
  
  if (allLocations.length === 0) {
    return [];
  }
  
  // Filter based on weather conditions
  let suitableLocations = allLocations;
  
  // If high rain probability, prefer indoor alternatives
  if (rainProbability > 60) {
    suitableLocations = allLocations.filter(loc => 
      loc.indoorAlternative || loc.weatherDependency === 'low'
    );
  }
  
  // If very hot weather, avoid high weather dependency locations during day
  if (temperature > 35) {
    suitableLocations = suitableLocations.filter(loc => 
      loc.weatherDependency !== 'high' || loc.indoorAlternative
    );
  }
  
  // If very cold weather, prefer indoor options
  if (temperature < 10) {
    suitableLocations = suitableLocations.filter(loc => 
      loc.indoorAlternative || loc.weatherDependency === 'low'
    );
  }
  
  // Return top 5 most suitable locations
  return suitableLocations.slice(0, 5);
};

// Get sightseeing by type
export const getSightseeingByType = (
  cityName: string,
  type: SightseeingLocation['type']
): SightseeingLocation[] => {
  const allLocations = getSightseeingLocations(cityName);
  return allLocations.filter(loc => loc.type === type);
};

// Search sightseeing locations by query
export const searchSightseeingLocations = (
  cityName: string,
  query: string
): SightseeingLocation[] => {
  const allLocations = getSightseeingLocations(cityName);
  const searchTerm = query.toLowerCase();
  
  return allLocations.filter(loc => 
    loc.name.toLowerCase().includes(searchTerm) ||
    loc.description.toLowerCase().includes(searchTerm) ||
    loc.type.toLowerCase().includes(searchTerm)
  );
};