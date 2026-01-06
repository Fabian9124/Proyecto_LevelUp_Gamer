import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { LoginBody } from './LoginBody';
import * as auth from '../../utils/auth';

// Mock de react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock de utils/auth
vi.mock('../../utils/auth', () => ({
  getToken: vi.fn(),
  isTokenValid: vi.fn(),
  setToken: vi.fn(),
}));

// Wrapper para BrowserRouter
const RouterWrapper = ({ children }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

// Mock de localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: vi.fn((key) => store[key] || null),
    setItem: vi.fn((key, value) => {
      store[key] = value.toString();
    }),
    removeItem: vi.fn((key) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

global.localStorage = localStorageMock;

// Mock global de fetch
global.fetch = vi.fn();

describe('LoginBody - Tests Unitarios', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.clear();
    auth.getToken.mockReturnValue(null);
    auth.isTokenValid.mockReturnValue(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ========== TESTS DE RENDERIZADO ==========
  describe('Renderizado del Componente', () => {
    it('renderiza el formulario de login correctamente', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      expect(screen.getByText('Level-Up Gamer!')).toBeInTheDocument();
      expect(screen.getAllByText('Iniciar Sesión').length).toBeGreaterThan(0);
      expect(screen.getByPlaceholderText('Correo de Usuario')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Contraseña')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument();
    });

    it('renderiza los enlaces adicionales correctamente', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      expect(screen.getByText('¿Olvidaste tu contraseña?')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /crear cuenta nueva/i })).toBeInTheDocument();
    });

    it('muestra el ícono de ojo para toggle de contraseña', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      const toggleIcon = screen.getByRole('button', { name: /mostrar contraseña/i });
      expect(toggleIcon).toBeInTheDocument();
    });
  });

  // ========== TESTS DE VALIDACIÓN DE CORREO ==========
  describe('Validación de Correo Electrónico', () => {
    it('valida correctamente un correo @duocuc.cl', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      await user.type(correoInput, 'estudiante@duocuc.cl');

      expect(correoInput).toHaveClass('is-valid');
      expect(correoInput).not.toHaveClass('is-invalid');
    });

    it('valida correctamente un correo @profesor.duoc.cl', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      await user.type(correoInput, 'profesor@profesor.duoc.cl');

      expect(correoInput).toHaveClass('is-valid');
    });

    it('valida correctamente un correo @gmail.com', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      await user.type(correoInput, 'usuario@gmail.com');

      expect(correoInput).toHaveClass('is-valid');
    });

    it('valida correctamente un correo @levelup.cl', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      await user.type(correoInput, 'admin@levelup.cl');

      expect(correoInput).toHaveClass('is-valid');
    });

    it('rechaza un correo con dominio no permitido', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      await user.type(correoInput, 'usuario@outlook.com');

      expect(correoInput).toHaveClass('is-invalid');
      expect(screen.getByText(/ingrese un correo válido/i)).toBeInTheDocument();
    });

    it('rechaza un correo sin @', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      await user.type(correoInput, 'usuariosindominio');

      expect(correoInput).toHaveClass('is-invalid');
    });

    it('valida el correo en tiempo real mientras se escribe', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      
      // Escribir correo incompleto
      await user.type(correoInput, 'usuario@');
      expect(correoInput).toHaveClass('is-invalid');

      // Completar con dominio válido
      await user.clear(correoInput);
      await user.type(correoInput, 'usuario@duocuc.cl');
      expect(correoInput).toHaveClass('is-valid');
    });
  });

  // ========== TESTS DE TOGGLE DE CONTRASEÑA ==========
  describe('Toggle Mostrar/Ocultar Contraseña', () => {
    it('inicia con contraseña oculta (type=password)', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      const passInput = screen.getByPlaceholderText('Contraseña');
      expect(passInput).toHaveAttribute('type', 'password');
    });

    it('muestra la contraseña al hacer click en el ícono', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const passInput = screen.getByPlaceholderText('Contraseña');
      const toggleIcon = screen.getByRole('button', { name: /mostrar contraseña/i });

      await user.click(toggleIcon);

      expect(passInput).toHaveAttribute('type', 'text');
      expect(screen.getByRole('button', { name: /ocultar contraseña/i })).toBeInTheDocument();
    });

    it('oculta la contraseña nuevamente al hacer segundo click', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const passInput = screen.getByPlaceholderText('Contraseña');
      const toggleIcon = screen.getByRole('button', { name: /mostrar contraseña/i });

      await user.click(toggleIcon);
      expect(passInput).toHaveAttribute('type', 'text');

      const hideIcon = screen.getByRole('button', { name: /ocultar contraseña/i });
      await user.click(hideIcon);
      
      expect(passInput).toHaveAttribute('type', 'password');
    });

    it('funciona con teclado (Enter)', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const passInput = screen.getByPlaceholderText('Contraseña');
      const toggleIcon = screen.getByRole('button', { name: /mostrar contraseña/i });

      toggleIcon.focus();
      await user.keyboard('{Enter}');

      expect(passInput).toHaveAttribute('type', 'text');
    });

    it('funciona con teclado (Space)', async () => {
      const user = userEvent.setup();
      render(<LoginBody />, { wrapper: RouterWrapper });

      const passInput = screen.getByPlaceholderText('Contraseña');
      const toggleIcon = screen.getByRole('button', { name: /mostrar contraseña/i });

      toggleIcon.focus();
      await user.keyboard(' ');

      expect(passInput).toHaveAttribute('type', 'text');
    });
  });

  // ========== TESTS DE AUTENTICACIÓN EXITOSA ==========
  describe('Autenticación Exitosa', () => {
    it('autentica correctamente a un administrador', async () => {
      const user = userEvent.setup();
      
      // Mock de respuestas del backend
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ token: 'mock-token-123' }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ 
            id: 1, 
            correoUsuario: 'admin@levelup.cl', 
            nombre: 'Admin',
            rol: 'ADMIN'
          }),
        });

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'admin@levelup.cl');
      await user.type(passInput, 'password123');
      await user.click(submitButton);

      // Verificar mensaje de éxito
      await waitFor(() => {
        expect(screen.getByText('¡Login exitoso!')).toBeInTheDocument();
      });

      // Verificar que se llamó a fetch correctamente
      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(global.fetch).toHaveBeenNthCalledWith(1, 'http://localhost:8081/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin@levelup.cl', password: 'password123' }),
      });

      // Verificar que se guardó en localStorage
      await waitFor(() => {
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          'sesionUsuario',
          expect.stringContaining('admin@levelup.cl')
        );
      });

      // Verificar navegación a /admin
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/admin');
      }, { timeout: 2000 });
    });

    it('autentica correctamente a un cliente', async () => {
      const user = userEvent.setup();
      
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ token: 'mock-token-456' }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ 
            id: 2, 
            correoUsuario: 'cliente@duocuc.cl', 
            nombre: 'Cliente',
            rol: 'CLIENTE'
          }),
        });

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'cliente@duocuc.cl');
      await user.type(passInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('¡Login exitoso!')).toBeInTheDocument();
      });

      await waitFor(() => {
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          'sesionCliente',
          expect.stringContaining('cliente@duocuc.cl')
        );
      });

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/cliente');
      }, { timeout: 2000 });
    });

    it('guarda el token correctamente', async () => {
      const user = userEvent.setup();
      const mockToken = 'jwt-token-123';
      
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ token: mockToken }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ 
            id: 1, 
            correoUsuario: 'user@gmail.com', 
            rol: 'CLIENTE'
          }),
        });

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'user@gmail.com');
      await user.type(passInput, 'pass123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(auth.setToken).toHaveBeenCalledWith(mockToken);
      });
    });
  });

  // ========== TESTS DE ERRORES DE AUTENTICACIÓN ==========
  describe('Errores de Autenticación', () => {
    it('muestra error con credenciales incorrectas (401)', async () => {
      const user = userEvent.setup();
      
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
      });

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'user@gmail.com');
      await user.type(passInput, 'wrongpassword');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/correo o contraseña incorrectos/i)).toBeInTheDocument();
      });

      expect(passInput).toHaveClass('is-invalid');
    });

    it('muestra error de conexión cuando fetch falla', async () => {
      const user = userEvent.setup();
      
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'user@gmail.com');
      await user.type(passInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/correo o contraseña incorrectos/i)).toBeInTheDocument();
      });
    });

    it('muestra error cuando no se recibe token del servidor', async () => {
      const user = userEvent.setup();
      
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({}), // Sin token
      });

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'user@gmail.com');
      await user.type(passInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/correo o contraseña incorrectos/i)).toBeInTheDocument();
      });
    });

    it('muestra error cuando falla la obtención del usuario', async () => {
      const user = userEvent.setup();
      
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ token: 'mock-token' }),
        })
        .mockResolvedValueOnce({
          ok: false,
          status: 500,
          text: async () => 'Error interno del servidor',
        });

      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');
      const submitButton = screen.getByRole('button', { name: /iniciar sesión/i });

      await user.type(correoInput, 'user@gmail.com');
      await user.type(passInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/correo o contraseña incorrectos/i)).toBeInTheDocument();
      });
    });
  });

  // ========== TESTS DE NAVEGACIÓN ==========
  describe('Navegación', () => {
    it('no redirige si el token no es válido', () => {
      auth.getToken.mockReturnValue('invalid-token');
      auth.isTokenValid.mockReturnValue(false);

      render(<LoginBody />, { wrapper: RouterWrapper });

      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('no redirige si no hay token', () => {
      auth.getToken.mockReturnValue(null);
      auth.isTokenValid.mockReturnValue(false);

      render(<LoginBody />, { wrapper: RouterWrapper });

      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  // ========== TESTS DE ACCESIBILIDAD ==========
  describe('Accesibilidad', () => {
    it('los inputs tienen labels asociados', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');

      expect(correoInput).toHaveAttribute('id', 'correo');
      expect(passInput).toHaveAttribute('id', 'pass');
    });

    it('el toggle de contraseña es accesible por teclado', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      const toggleIcon = screen.getByRole('button', { name: /mostrar contraseña/i });

      expect(toggleIcon).toHaveAttribute('tabIndex', '0');
      expect(toggleIcon).toHaveAttribute('aria-label');
    });

    it('los campos tienen atributo required', () => {
      render(<LoginBody />, { wrapper: RouterWrapper });

      const correoInput = screen.getByPlaceholderText('Correo de Usuario');
      const passInput = screen.getByPlaceholderText('Contraseña');

      expect(correoInput).toBeRequired();
      expect(passInput).toBeRequired();
    });
  });
});
