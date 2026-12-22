export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  appUrl: import.meta.env.VITE_APP_URL || 'http://localhost:5173',
  useLocalData: String(import.meta.env.VITE_USE_LOCAL_DATA || '').toLowerCase() === 'true',
}
