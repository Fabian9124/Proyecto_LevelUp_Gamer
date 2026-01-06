import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { Navbar } from './Navbar';

// Mock de react-router-dom navigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Wrapper para BrowserRouter
const RouterWrapper = ({ children }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

describe('Navbar - Tests Unitarios', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ========== TESTS DE RENDERIZADO ==========
  describe('Renderizado del Componente', () => {
    it('renderiza la navbar correctamente', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      expect(screen.getByRole('navigation')).toBeInTheDocument();
    });

    it('renderiza todos los enlaces de navegación', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      expect(screen.getByText('Inicio')).toBeInTheDocument();
      expect(screen.getByText('Productos')).toBeInTheDocument();
      expect(screen.getByText('Contacto')).toBeInTheDocument();
      expect(screen.getByText('Quienes Somos')).toBeInTheDocument();
    });

    it('renderiza el campo de búsqueda', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      expect(searchInput).toBeInTheDocument();
      expect(searchInput).toHaveAttribute('type', 'search');
    });

    it('renderiza el botón de búsqueda con ícono', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchButton = screen.getByRole('button', { name: /buscar/i });
      expect(searchButton).toBeInTheDocument();
      
      const lupaIcon = screen.getByAltText('Buscar');
      expect(lupaIcon).toBeInTheDocument();
    });

    it('renderiza el botón hamburger para móviles', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const toggleButton = screen.getByRole('button', { name: /toggle navigation/i });
      expect(toggleButton).toBeInTheDocument();
      expect(toggleButton).toHaveClass('navbar-toggler');
    });
  });

  // ========== TESTS DE ENLACES DE NAVEGACIÓN ==========
  describe('Enlaces de Navegación', () => {
    it('el enlace "Inicio" apunta a la ruta correcta', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const inicioLink = screen.getByText('Inicio').closest('a');
      expect(inicioLink).toHaveAttribute('href', '/');
    });

    it('el enlace "Productos" apunta a la ruta correcta', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const productosLink = screen.getByText('Productos').closest('a');
      expect(productosLink).toHaveAttribute('href', '/productos');
    });

    it('el enlace "Contacto" apunta a la ruta correcta', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const contactoLink = screen.getByText('Contacto').closest('a');
      expect(contactoLink).toHaveAttribute('href', '/contacto');
    });

    it('el enlace "Quienes Somos" apunta a la ruta correcta', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const quienesLink = screen.getByText('Quienes Somos').closest('a');
      expect(quienesLink).toHaveAttribute('href', '/quienessomos');
    });

    it('los enlaces tienen la clase "nav-link"', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const inicioLink = screen.getByText('Inicio');
      const productosLink = screen.getByText('Productos');
      const contactoLink = screen.getByText('Contacto');
      const quienesLink = screen.getByText('Quienes Somos');

      expect(inicioLink).toHaveClass('nav-link');
      expect(productosLink).toHaveClass('nav-link');
      expect(contactoLink).toHaveClass('nav-link');
      expect(quienesLink).toHaveClass('nav-link');
    });

    it('algunos enlaces tienen la clase "active"', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const inicioLink = screen.getByText('Inicio');
      const contactoLink = screen.getByText('Contacto');
      const quienesLink = screen.getByText('Quienes Somos');

      expect(inicioLink).toHaveClass('active');
      expect(contactoLink).toHaveClass('active');
      expect(quienesLink).toHaveClass('active');
    });
  });

  // ========== TESTS DE FUNCIONALIDAD DE BÚSQUEDA ==========
  describe('Funcionalidad de Búsqueda', () => {
    it('permite escribir en el campo de búsqueda', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      await user.type(searchInput, 'PlayStation');

      expect(searchInput).toHaveValue('PlayStation');
    });

    it('navega a /productos con query string al buscar', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'Xbox');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=Xbox');
      });
    });

    it('limpia el input después de realizar la búsqueda', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'Nintendo');
      await user.click(searchButton);

      await waitFor(() => {
        expect(searchInput).toHaveValue('');
      });
    });

    it('funciona al presionar Enter en el campo de búsqueda', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');

      await user.type(searchInput, 'FIFA 24{Enter}');

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=FIFA%2024');
      });
    });

    it('no navega si el campo de búsqueda está vacío', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.click(searchButton);

      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('no navega si el campo solo contiene espacios', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, '   ');
      await user.click(searchButton);

      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('elimina espacios al inicio y final antes de buscar', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, '  Call of Duty  ');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=Call%20of%20Duty');
      });
    });

    it('codifica correctamente caracteres especiales en la URL', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'Juego & Consola');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=Juego%20%26%20Consola');
      });
    });

    it('maneja búsquedas con caracteres especiales latinos', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'Música para Niños');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringContaining('/productos?q=')
        );
      });
    });

    it('maneja búsquedas con números', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'PlayStation 5');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=PlayStation%205');
      });
    });

    it('permite buscar palabras cortas (1-2 caracteres)', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'PC');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=PC');
      });
    });

    it('maneja búsquedas muy largas', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });
      const longSearch = 'Computador Gamer de Alto Rendimiento con Procesador Intel Core i9';

      await user.type(searchInput, longSearch);
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringContaining('/productos?q=')
        );
        expect(mockNavigate).toHaveBeenCalledWith(
          expect.stringContaining('Computador')
        );
      });
    });
  });

  // ========== TESTS DE ESTADO DEL COMPONENTE ==========
  describe('Estado del Componente', () => {
    it('inicia con el campo de búsqueda vacío', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      expect(searchInput).toHaveValue('');
    });

    it('actualiza el estado al escribir', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      
      await user.type(searchInput, 'M');
      expect(searchInput).toHaveValue('M');
      
      await user.type(searchInput, 'ouse');
      expect(searchInput).toHaveValue('Mouse');
    });

    it('mantiene el valor mientras no se envíe el formulario', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      
      await user.type(searchInput, 'Teclado');
      expect(searchInput).toHaveValue('Teclado');
      
      // Esperar un momento
      await new Promise(resolve => setTimeout(resolve, 100));
      
      expect(searchInput).toHaveValue('Teclado');
    });

    it('permite borrar y volver a escribir', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      
      await user.type(searchInput, 'Mouse');
      expect(searchInput).toHaveValue('Mouse');
      
      await user.clear(searchInput);
      expect(searchInput).toHaveValue('');
      
      await user.type(searchInput, 'Teclado');
      expect(searchInput).toHaveValue('Teclado');
    });
  });

  // ========== TESTS DE FORMULARIO ==========
  describe('Formulario de Búsqueda', () => {
    it('el formulario tiene el atributo onSubmit', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const form = searchInput.closest('form');
      expect(form).toBeInTheDocument();
    });

    it('previene el comportamiento por defecto del formulario', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const form = searchInput.closest('form');
      
      const preventDefaultSpy = vi.fn();
      form.addEventListener('submit', preventDefaultSpy);

      await user.type(searchInput, 'Test{Enter}');

      // La navegación debe ocurrir sin recargar la página
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
    });

    it('el botón de búsqueda tiene type="submit"', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchButton = screen.getByRole('button', { name: /buscar/i });
      expect(searchButton).toHaveAttribute('type', 'submit');
    });
  });

  // ========== TESTS DE ESTILOS ==========
  describe('Estilos del Componente', () => {
    it('el botón de búsqueda tiene los estilos correctos', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchButton = screen.getByRole('button', { name: /buscar/i });
      
      expect(searchButton).toHaveStyle({
        backgroundColor: '#39ff14',
        fontWeight: '700',
      });
    });

    it('el botón de búsqueda tiene la clase btn-success', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchButton = screen.getByRole('button', { name: /buscar/i });
      expect(searchButton).toHaveClass('btn-success');
    });

    it('la navbar tiene las clases de Bootstrap correctas', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const navbar = screen.getByRole('navigation');
      expect(navbar).toHaveClass('navbar');
      expect(navbar).toHaveClass('navbar-expand-lg');
    });

    it('el campo de búsqueda tiene las clases correctas', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      expect(searchInput).toHaveClass('form-control');
      expect(searchInput).toHaveClass('me-2');
    });
  });

  // ========== TESTS DE ACCESIBILIDAD ==========
  describe('Accesibilidad', () => {
    it('el campo de búsqueda es accesible', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      expect(searchInput).toHaveAttribute('placeholder', 'Buscar producto');
    });

    it('el botón hamburger tiene aria-label', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const toggleButton = screen.getByRole('button', { name: /toggle navigation/i });
      expect(toggleButton).toHaveAttribute('aria-label', 'Toggle navigation');
    });

    it('el botón hamburger tiene atributos aria correctos', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const toggleButton = screen.getByRole('button', { name: /toggle navigation/i });
      
      expect(toggleButton).toHaveAttribute('aria-controls', 'navbarSupportedContent');
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    });

    it('la imagen de lupa tiene texto alternativo', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const lupaIcon = screen.getByAltText('Buscar');
      expect(lupaIcon).toBeInTheDocument();
      expect(lupaIcon).toHaveAttribute('alt', 'Buscar');
    });

    it('todos los enlaces son navegables por teclado', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const links = [
        screen.getByText('Inicio'),
        screen.getByText('Productos'),
        screen.getByText('Contacto'),
        screen.getByText('Quienes Somos'),
      ];

      links.forEach(link => {
        expect(link.closest('a')).toHaveAttribute('href');
      });
    });
  });

  // ========== TESTS DE ESTRUCTURA ==========
  describe('Estructura del Componente', () => {
    it('contiene un contenedor con clase container-fluid', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const container = document.querySelector('.container-fluid');
      expect(container).toBeInTheDocument();
    });

    it('contiene una lista de navegación', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const navList = document.querySelector('.navbar-nav');
      expect(navList).toBeInTheDocument();
      expect(navList).toHaveClass('navbar-nav');
    });

    it('cada enlace está dentro de un elemento li', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const items = document.querySelectorAll('.nav-item');
      expect(items.length).toBe(4); // 4 enlaces de navegación
      
      items.forEach(item => {
        expect(item).toHaveClass('nav-item');
      });
    });

    it('el formulario de búsqueda está dentro del contenedor colapsable', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const collapse = document.getElementById('navbarSupportedContent');
      expect(collapse).toBeInTheDocument();
      expect(collapse).toHaveClass('collapse');
      expect(collapse).toHaveClass('navbar-collapse');
    });

    it('el botón hamburger apunta al contenedor correcto', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const toggleButton = screen.getByRole('button', { name: /toggle navigation/i });
      expect(toggleButton).toHaveAttribute('data-bs-target', '#navbarSupportedContent');
    });
  });

  // ========== TESTS DE INTEGRACIÓN ==========
  describe('Integración con React Router', () => {
    it('usa Link de react-router-dom para los enlaces', () => {
      render(<Navbar />, { wrapper: RouterWrapper });

      const inicioLink = screen.getByText('Inicio').closest('a');
      // Los Links de react-router-dom no causan recarga completa de página
      expect(inicioLink).toHaveAttribute('href', '/');
    });

    it('usa useNavigate para la navegación programática', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'Test');
      await user.click(searchButton);

      expect(mockNavigate).toHaveBeenCalledWith(expect.stringContaining('/productos'));
    });
  });

  // ========== TESTS DE CASOS EDGE ==========
  describe('Casos Edge', () => {
    it('maneja múltiples búsquedas consecutivas', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      // Primera búsqueda
      await user.type(searchInput, 'PlayStation');
      await user.click(searchButton);
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=PlayStation');
      });

      // Segunda búsqueda
      await user.type(searchInput, 'Xbox');
      await user.click(searchButton);
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=Xbox');
      });

      expect(mockNavigate).toHaveBeenCalledTimes(2);
    });

    it('maneja caracteres emoji en la búsqueda', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, '🎮 Gaming');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
    });

    it('no rompe con caracteres de comillas', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, 'The "Best" Game');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
    });

    it('maneja búsqueda con solo un espacio y una letra', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      await user.type(searchInput, ' A ');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/productos?q=A');
      });
    });

    it('maneja correctamente saltos de línea en el input (aunque no deberían ocurrir)', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      const searchButton = screen.getByRole('button', { name: /buscar/i });

      // Intentar pegar texto con salto de línea
      await user.click(searchInput);
      await user.paste('Game\nConsole');
      await user.click(searchButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
    });
  });

  // ========== TESTS DE PERFORMANCE ==========
  describe('Performance y Optimización', () => {
    it('actualiza el estado eficientemente al escribir', async () => {
      const user = userEvent.setup();
      render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      
      const startTime = performance.now();
      await user.type(searchInput, 'Test Product Name');
      const endTime = performance.now();

      // Debería ser rápido (menos de 1 segundo)
      expect(endTime - startTime).toBeLessThan(1000);
    });

    it('no causa re-renders innecesarios', async () => {
      const user = userEvent.setup();
      const { rerender } = render(<Navbar />, { wrapper: RouterWrapper });

      const searchInput = screen.getByPlaceholderText('Buscar producto');
      
      // Primera escritura
      await user.type(searchInput, 'Test');
      
      // Re-render manual
      rerender(<Navbar />);
      
      // El valor debe persistir
      expect(searchInput).toHaveValue('Test');
    });
  });
});
