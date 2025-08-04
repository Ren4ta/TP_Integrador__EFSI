import axios from 'axios';

// Configuración base de la API
// Cambia esta URL por la URL de tu backend
const API_BASE_URL = 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token de autorización
api.interceptors.request.use(
  (config) => {
    // El token se agregará automáticamente desde el AuthContext
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      // Aquí podrías redirigir al login
      console.log('Token expirado o inválido');
    }
    return Promise.reject(error);
  }
);

export default api; 