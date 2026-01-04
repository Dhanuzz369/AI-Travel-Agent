// Common Indian cities and their variations
const INDIAN_CITIES = [
  // Major metros
  'mumbai', 'delhi', 'bangalore', 'bengaluru', 'kolkata', 'chennai', 'hyderabad', 'pune', 'ahmedabad', 'surat',
  
  // Popular tourist destinations
  'goa', 'jaipur', 'udaipur', 'jodhpur', 'pushkar', 'agra', 'varanasi', 'rishikesh', 'haridwar', 'dehradun',
  'shimla', 'manali', 'dharamshala', 'mcleodganj', 'kasol', 'tosh', 'malana', 'spiti', 'leh', 'ladakh',
  'srinagar', 'gulmarg', 'pahalgam', 'amritsar', 'chandigarh', 'mussoorie', 'nainital', 'jim corbett',
  'kochi', 'munnar', 'thekkady', 'alleppey', 'kumarakom', 'wayanad', 'ooty', 'kodaikanal', 'coorg',
  'mysore', 'hampi', 'badami', 'aihole', 'pattadakal', 'gokarna', 'udupi', 'mangalore',
  'pondicherry', 'puducherry', 'mahabalipuram', 'kanchipuram', 'thanjavur', 'madurai', 'rameswaram',
  'kanyakumari', 'trivandrum', 'thiruvananthapuram', 'varkala', 'kovalam',
  
  // Hill stations
  'darjeeling', 'gangtok', 'kalimpong', 'kurseong', 'mirik', 'pelling', 'lachung', 'lachen',
  'shillong', 'cherrapunji', 'mawlynnong', 'kaziranga', 'majuli', 'tezpur', 'guwahati',
  'imphal', 'kohima', 'aizawl', 'agartala', 'itanagar',
  
  // Rajasthan
  'bikaner', 'jaisalmer', 'mount abu', 'chittorgarh', 'kumbhalgarh', 'ranakpur', 'bundi', 'ajmer',
  
  // Gujarat
  'rajkot', 'vadodara', 'bhavnagar', 'junagadh', 'dwarka', 'somnath', 'kutch', 'rann of kutch',
  
  // Maharashtra
  'nashik', 'aurangabad', 'lonavala', 'khandala', 'mahabaleshwar', 'panchgani', 'matheran', 'alibaug',
  
  // Madhya Pradesh
  'bhopal', 'indore', 'ujjain', 'gwalior', 'khajuraho', 'orchha', 'sanchi', 'mandu', 'pachmarhi',
  
  // Uttar Pradesh
  'lucknow', 'kanpur', 'allahabad', 'prayagraj', 'mathura', 'vrindavan', 'ayodhya', 'sarnath',
  
  // Bihar & Jharkhand
  'patna', 'gaya', 'bodhgaya', 'rajgir', 'nalanda', 'ranchi', 'jamshedpur', 'dhanbad',
  
  // Odisha
  'bhubaneswar', 'puri', 'konark', 'chilika', 'cuttack', 'sambalpur',
  
  // Andhra Pradesh & Telangana
  'visakhapatnam', 'vijayawada', 'tirupati', 'warangal', 'nizamabad',
  
  // Karnataka
  'hubli', 'belgaum', 'gulbarga', 'bijapur', 'chikmagalur', 'sakleshpur', 'kabini',
  
  // Tamil Nadu
  'salem', 'coimbatore', 'tiruchirapalli', 'tirunelveli', 'vellore', 'yelagiri', 'yercaud'
];

// State mappings for better context
const STATE_MAPPINGS: { [key: string]: string[] } = {
  'rajasthan': ['jaipur', 'udaipur', 'jodhpur', 'pushkar', 'bikaner', 'jaisalmer', 'mount abu', 'ajmer'],
  'himachal pradesh': ['shimla', 'manali', 'dharamshala', 'mcleodganj', 'kasol', 'spiti', 'dalhousie'],
  'uttarakhand': ['dehradun', 'mussoorie', 'nainital', 'rishikesh', 'haridwar', 'jim corbett', 'auli'],
  'kerala': ['kochi', 'munnar', 'thekkady', 'alleppey', 'kumarakom', 'wayanad', 'kovalam', 'varkala'],
  'karnataka': ['bangalore', 'bengaluru', 'mysore', 'coorg', 'hampi', 'gokarna', 'chikmagalur'],
  'goa': ['north goa', 'south goa', 'panaji', 'margao', 'calangute', 'baga', 'anjuna', 'arambol'],
  'tamil nadu': ['chennai', 'ooty', 'kodaikanal', 'mahabalipuram', 'madurai', 'rameswaram'],
  'maharashtra': ['mumbai', 'pune', 'lonavala', 'mahabaleshwar', 'nashik', 'aurangabad'],
  'west bengal': ['kolkata', 'darjeeling', 'kalimpong', 'sundarbans', 'digha', 'mandarmani'],
  'jammu and kashmir': ['srinagar', 'gulmarg', 'pahalgam', 'leh', 'ladakh', 'jammu', 'katra']
};

export interface LocationInfo {
  city: string;
  state?: string;
  confidence: number;
}

export const extractLocationFromQuery = (query: string): LocationInfo | null => {
  const normalizedQuery = query.toLowerCase();
  
  // Direct city match
  for (const city of INDIAN_CITIES) {
    if (normalizedQuery.includes(city)) {
      const state = findStateForCity(city);
      return {
        city: city,
        state: state,
        confidence: 0.9
      };
    }
  }
  
  // State-based search
  for (const [state, cities] of Object.entries(STATE_MAPPINGS)) {
    if (normalizedQuery.includes(state)) {
      // If state is mentioned, return the most popular city in that state
      return {
        city: cities[0],
        state: state,
        confidence: 0.7
      };
    }
  }
  
  // Regional keywords
  const regionalKeywords = {
    'hill station': 'shimla',
    'hills': 'shimla',
    'mountains': 'manali',
    'beach': 'goa',
    'beaches': 'goa',
    'desert': 'jaisalmer',
    'backwaters': 'alleppey',
    'heritage': 'jaipur',
    'palace': 'udaipur',
    'fort': 'jodhpur',
    'temple': 'varanasi',
    'spiritual': 'rishikesh',
    'adventure': 'manali',
    'trekking': 'manali',
    'wildlife': 'jim corbett',
    'tea gardens': 'munnar',
    'coffee': 'coorg'
  };
  
  for (const [keyword, city] of Object.entries(regionalKeywords)) {
    if (normalizedQuery.includes(keyword)) {
      const state = findStateForCity(city);
      return {
        city: city,
        state: state,
        confidence: 0.6
      };
    }
  }
  
  return null;
};

const findStateForCity = (city: string): string | undefined => {
  for (const [state, cities] of Object.entries(STATE_MAPPINGS)) {
    if (cities.includes(city)) {
      return state;
    }
  }
  return undefined;
};

// Get popular destinations near a given city
export const getNearbyDestinations = (city: string): string[] => {
  const state = findStateForCity(city);
  if (state && STATE_MAPPINGS[state]) {
    return STATE_MAPPINGS[state].filter(c => c !== city).slice(0, 3);
  }
  
  // Fallback to popular destinations
  return ['jaipur', 'goa', 'manali'].filter(c => c !== city).slice(0, 2);
};

// Validate if a location is in India
export const isIndianLocation = (location: string): boolean => {
  return INDIAN_CITIES.includes(location.toLowerCase()) || 
         Object.keys(STATE_MAPPINGS).some(state => 
           location.toLowerCase().includes(state) || 
           STATE_MAPPINGS[state].includes(location.toLowerCase())
         );
};