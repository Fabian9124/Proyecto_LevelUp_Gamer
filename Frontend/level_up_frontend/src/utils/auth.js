// Utilidades para manejo de JWT y sesión en localStorage
export function getToken() {
  return localStorage.getItem('token');
}

export function setToken(token) {
  if (!token) return;
  localStorage.setItem('token', token);
  try {
    const payload = parseJwt(token);
    const exp = payload?.exp;
    if (exp) {
      let expMs = exp;
      if (exp < 1000000000000) expMs = exp * 1000;
      localStorage.setItem('tokenExp', String(expMs));
    }
  } catch (e) {
    // ignore
  }
}

export function removeToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('tokenExp');
}

export function parseJwt(token) {
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const payload = parts[1];
    const b64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(b64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}

export function isTokenValid(token) {
  if (!token) return false;
  try {
    const payload = parseJwt(token);
    if (!payload) return false;
    const exp = payload.exp;
    if (!exp) return true; // no exp claim → assume valid
    let expMs = exp;
    if (exp < 1000000000000) expMs = exp * 1000;
    return Date.now() < expMs;
  } catch (e) {
    return false;
  }
}

export function logout(redirect = true) {
  removeToken();
  try {
    localStorage.removeItem('sesionUsuario');
    localStorage.removeItem('sesionCliente');
    localStorage.removeItem('sesion');
    localStorage.removeItem('usuario');
  } catch (e) {}
  if (redirect) window.location.href = '/login';
}

export function redirectToSession() {
  const s = localStorage.getItem('sesionUsuario') || localStorage.getItem('sesionCliente') || localStorage.getItem('sesion') || localStorage.getItem('usuario');
  if (!s) return false;
  try {
    const obj = JSON.parse(s);
    const role = (obj.rol || obj.role || '').toString().toLowerCase();
    if (role.includes('admin')) {
      window.location.href = '/admin';
      return true;
    }
    window.location.href = '/cliente';
    return true;
  } catch (e) {
    return false;
  }
}

export default {
  getToken,
  setToken,
  removeToken,
  parseJwt,
  isTokenValid,
  logout,
  redirectToSession
};
