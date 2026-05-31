// API Service para consumir el backend de BBVA

const API_BASE_URL = 'http://localhost:5000/api';

// Configurar token en localStorage
const setToken = (token) => {
  localStorage.setItem('token', token);
};

const getToken = () => {
  return localStorage.getItem('token');
};

const removeToken = () => {
  localStorage.removeItem('token');
};

// Headers con autenticación
const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// AUTENTICACIÓN
export const authService = {
  async login(tipo_documento, numero_documento, contraseña) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo_documento,
          numero_documento,
          contraseña
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error en el login');
      }

      setToken(data.token);
      return data;
    } catch (error) {
      console.error('Error de login:', error);
      throw error;
    }
  },

  async verify() {
    try {
      const token = getToken();
      if (!token) return null;

      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });

      const data = await response.json();
      return response.ok ? data : null;
    } catch (error) {
      console.error('Error verificando token:', error);
      return null;
    }
  },

  logout() {
    removeToken();
  }
};

// AFILIACIÓN
export const afiliacionService = {
  async registrar(datos) {
    try {
      const response = await fetch(`${API_BASE_URL}/afiliacion/registrar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error en el registro');
      }

      return data;
    } catch (error) {
      console.error('Error de registro:', error);
      throw error;
    }
  },

  async obtenerEstado(numero_documento) {
    try {
      const response = await fetch(`${API_BASE_URL}/afiliacion/estado/${numero_documento}`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al obtener estado');
      }

      return data;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  },

  async listar() {
    try {
      const response = await fetch(`${API_BASE_URL}/afiliacion/listar`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al listar');
      }

      return data;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  }
};

// USUARIOS
export const usersService = {
  async obtenerPerfil() {
    try {
      const response = await fetch(`${API_BASE_URL}/users/perfil`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al obtener perfil');
      }

      return data;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  },

  async obtenerCuentas() {
    try {
      const response = await fetch(`${API_BASE_URL}/users/cuentas`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al obtener cuentas');
      }

      return data;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  },

  async obtenerDetallesCuenta(cuenta_id) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/cuentas/${cuenta_id}`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al obtener detalles');
      }

      return data;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  },

  async crearTransaccion(cuenta_id, tipo_transaccion, monto, descripcion = '') {
    try {
      const response = await fetch(`${API_BASE_URL}/users/transacciones`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          cuenta_id,
          tipo_transaccion,
          monto,
          descripcion
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al crear transacción');
      }

      return data;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  }
};

// Health check
export const apiService = {
  async checkHealth() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();
      return response.ok;
    } catch (error) {
      console.error('API no disponible:', error);
      return false;
    }
  }
};

export default {
  authService,
  afiliacionService,
  usersService,
  apiService,
  setToken,
  getToken,
  removeToken
};
