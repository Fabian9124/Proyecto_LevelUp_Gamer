import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { MostrarProducto } from './MostrarProducto';

// Wrapper para react-router-dom
const RouterWrapper = ({ children }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

// Mock de productos para tests
const mockProductos = [
  {
    id: 1,
    nombre: 'PlayStation 5',
    precio: 599990,
    imagen: 'ps5.jpg',
    categoria: { id: 1, nombre: 'Consolas' },
  },
  {
    id: 2,
    nombre: 'Xbox Series X',
    precio: 549990,
    imagen: 'xbox.jpg',
    categoria: { id: 1, nombre: 'Consolas' },
  },
  {
    id: 3,
    nombre: 'FIFA 24',
    precio: 59990,
    imagen: 'fifa24.jpg',
    categoria: { id: 2, nombre: 'Juegos' },
  },
  {
    id: 4,
    nombre: 'Call of Duty',
    precio: 69990,
    imagen: 'cod.jpg',
    categoria: { id: 2, nombre: 'Juegos' },
  },
];

const mockCategorias = [
  { id: 1, nombre: 'Consolas' },
  { id: 2, nombre: 'Juegos' },
  { id: 3, nombre: 'Accesorios' },
];

describe('MostrarProducto - Tests Unitarios', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  // ========== TEST DE RENDERIZADO INICIAL ==========
  it('renderiza el título correctamente', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    expect(screen.getByText('Nuestros Productos')).toBeInTheDocument();
  });

  // ========== TEST DE CARGA DE PRODUCTOS ==========
  it('carga y muestra los productos correctamente', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    // Esperar a que se carguen los productos
    await waitFor(() => {
      expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
    });

    expect(screen.getByText('Xbox Series X')).toBeInTheDocument();
    expect(screen.getByText('FIFA 24')).toBeInTheDocument();
    expect(screen.getByText('Call of Duty')).toBeInTheDocument();
  });

  // ========== TEST DE PRECIOS ==========
  it('muestra los precios formateados correctamente', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText('$599.990')).toBeInTheDocument();
    });

    expect(screen.getByText('$549.990')).toBeInTheDocument();
    expect(screen.getByText('$59.990')).toBeInTheDocument();
  });

  // ========== TEST DE DROPDOWN DE CATEGORÍAS ==========
  it('renderiza el dropdown de categorías', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText('Todos los productos')).toBeInTheDocument();
    });

    const dropdown = document.getElementById('dropdownCategorias');
    expect(dropdown).toBeInTheDocument();
  });

  // ========== TEST DE SIN PRODUCTOS ==========
  it('muestra mensaje cuando no hay productos', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText('No se encontraron productos.')).toBeInTheDocument();
    });
  });

  // ========== TEST DE ERROR DE RED ==========
  it('maneja errores de carga de productos', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    global.fetch
      .mockRejectedValueOnce(new Error('Error de red'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    consoleErrorSpy.mockRestore();
  });
});

describe('MostrarProducto - Tests de Integración', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  // ========== TEST DE FILTRADO POR CATEGORÍA ==========
  it('filtra productos por categoría seleccionada', async () => {
    const user = userEvent.setup();
    
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    // Esperar a que se carguen los productos
    await waitFor(() => {
      expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
    });

    // Abrir dropdown
    const dropdownButton = document.getElementById('dropdownCategorias');
    await user.click(dropdownButton);

    // Seleccionar categoría "Consolas"
    const consolasOption = screen.getByText('Consolas');
    await user.click(consolasOption);

    // Verificar que solo se muestran las consolas
    await waitFor(() => {
      expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
      expect(screen.getByText('Xbox Series X')).toBeInTheDocument();
      expect(screen.queryByText('FIFA 24')).not.toBeInTheDocument();
      expect(screen.queryByText('Call of Duty')).not.toBeInTheDocument();
    });
  });

  // ========== TEST DE CAMBIO ENTRE CATEGORÍAS ==========
  it('cambia entre diferentes categorías correctamente', async () => {
    const user = userEvent.setup();
    
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
    });

    // Seleccionar "Juegos" - usar el botón principal del dropdown por id
    let dropdown = document.getElementById('dropdownCategorias');
    await user.click(dropdown);
    
    // Buscar entre los items del dropdown
    const juegosOption = screen.getAllByText('Juegos').find(el => el.classList.contains('dropdown-item'));
    await user.click(juegosOption);

    // Verificar que solo se muestran juegos
    await waitFor(() => {
      expect(screen.getByText('FIFA 24')).toBeInTheDocument();
      expect(screen.getByText('Call of Duty')).toBeInTheDocument();
      expect(screen.queryByText('PlayStation 5')).not.toBeInTheDocument();
    });

    // Volver a "Todos los productos"
    dropdown = document.getElementById('dropdownCategorias');
    await user.click(dropdown);
    
    const todosOption = screen.getAllByText('Todos los productos').find(el => el.classList.contains('dropdown-item'));
    await user.click(todosOption);

    // Verificar que se muestran todos nuevamente
    await waitFor(() => {
      expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
      expect(screen.getByText('FIFA 24')).toBeInTheDocument();
    });
  });

  // ========== TEST DE BOTÓN "VER MÁS" ==========
  it('muestra botón "Ver más" en cada producto', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      const verMasButtons = screen.getAllByText('Ver más');
      expect(verMasButtons).toHaveLength(mockProductos.length);
    });
  });

  // ========== TEST DE LINKS A DETALLE ==========
  it('genera links correctos para ver detalle de productos', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      const verMasLinks = screen.getAllByText('Ver más');
      expect(verMasLinks[0].closest('a')).toHaveAttribute('href', '/productos/1');
      expect(verMasLinks[1].closest('a')).toHaveAttribute('href', '/productos/2');
    });
  });

  // ========== TEST DE CARGA DE CATEGORÍAS ÚNICAS ==========
  it('carga categorías únicas sin duplicados', async () => {
    const user = userEvent.setup();
    
    const categoriasConDuplicados = [
      { id: 1, nombre: 'Consolas' },
      { id: 2, nombre: 'Consolas' },
      { id: 3, nombre: 'Juegos' },
    ];

    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => categoriasConDuplicados,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
    });

    // Abrir dropdown usando el id
    const dropdown = document.getElementById('dropdownCategorias');
    await user.click(dropdown);

    // Verificar que solo hay una opción "Consolas" en el dropdown-menu
    const dropdownItems = screen.getAllByText('Consolas').filter(el => el.classList.contains('dropdown-item'));
    expect(dropdownItems).toHaveLength(1);
  });

  // ========== TEST DE IMÁGENES DE PRODUCTOS ==========
  it('renderiza imágenes de productos con URLs correctas', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductos,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategorias,
      });

    render(
      <RouterWrapper>
        <MostrarProducto />
      </RouterWrapper>
    );

    await waitFor(() => {
      const img = screen.getByAltText('PlayStation 5');
      expect(img).toHaveAttribute('src', 'http://localhost:8082/imagenes/ps5.jpg');
    });
  });
});
