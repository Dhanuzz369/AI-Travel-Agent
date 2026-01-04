// Environment configuration
export const ENV = {
  OPENWEATHER_API_KEY: 'f612fe131ad405725891c19231eecf16',
  OPENROUTER_API_KEY: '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',
  OPENWEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
  OPENROUTER_BASE_URL: 'https://openrouter.ai/api/v1/chat/completions'
};

// Validate that required environment variables are present
export const validateEnv = () => {
  const required = ['OPENWEATHER_API_KEY', 'OPENROUTER_API_KEY'];
  const missing = required.filter(key => !ENV[key as keyof typeof ENV]);
  
  if (missing.length > 0) {
    console.warn(`Missing environment variables: ${missing.join(', ')}`);
    return false;
  }
  
  return true;
};