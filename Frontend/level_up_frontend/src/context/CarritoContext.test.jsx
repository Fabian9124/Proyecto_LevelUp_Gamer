import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CarritoProvider, useCarrito } from './CarritoContext';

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

// Productos de prueba
const mockProducto1 = {
  id: 1,
  nombre: 'PlayStation 5',
  precio: 599990,
  imagen: 'ps5.jpg',
};

const mockProducto2 = {
  id: 2,
  nombre: 'Xbox Series X',
  precio: 549990,
  imagen: 'xbox.jpg',
};

const mockProducto3 = {
  id: 3,
  nombre: 'FIFA 24',
  precio: 59990,
  imagen: 'fifa24.jpg',
};

describe('CarritoContext - Tests Unitarios', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  // ========== TEST DE INICIALIZACIÓN ==========
  it('inicializa con carrito vacío cuando no hay datos en localStorage', () => {
    localStorageMock.getItem.mockReturnValueOnce(null);
    
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.cantidadTotal).toBe(0);
    expect(result.current.subtotal).toBe(0);
  });

  it('carga datos desde localStorage al inicializar', () => {
    const carritoGuardado = [
      { ...mockProducto1, cantidad: 2 },
      { ...mockProducto2, cantidad: 1 },
    ];
    
    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(carritoGuardado));
    
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    expect(result.current.items).toHaveLength(2);
    expect(result.current.items[0].nombre).toBe('PlayStation 5');
    expect(result.current.cantidadTotal).toBe(3);
  });

  // ========== TESTS DE AGREGAR ITEMS ==========
  it('agrega un producto nuevo al carrito', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe(1);
    expect(result.current.items[0].nombre).toBe('PlayStation 5');
    expect(result.current.items[0].cantidad).toBe(1);
  });

  it('incrementa la cantidad si el producto ya existe', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 2);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].cantidad).toBe(3);
  });

  it('agrega múltiples productos diferentes', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
      result.current.agregarItem(mockProducto2, 1);
      result.current.agregarItem(mockProducto3, 2);
    });

    expect(result.current.items).toHaveLength(3);
    expect(result.current.cantidadTotal).toBe(4);
  });

  // ========== TESTS DE ELIMINAR ITEMS ==========
  it('elimina un producto del carrito', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
      result.current.agregarItem(mockProducto2, 1);
    });

    expect(result.current.items).toHaveLength(2);

    act(() => {
      result.current.eliminarItem(1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe(2);
  });

  it('no afecta el carrito al eliminar un producto inexistente', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    act(() => {
      result.current.eliminarItem(999);
    });

    expect(result.current.items).toHaveLength(1);
  });

  // ========== TESTS DE ACTUALIZAR CANTIDAD ==========
  it('actualiza la cantidad de un producto', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    act(() => {
      result.current.actualizarCantidad(1, 5);
    });

    expect(result.current.items[0].cantidad).toBe(5);
  });

  it('elimina el producto si la cantidad se actualiza a 0', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    act(() => {
      result.current.actualizarCantidad(1, 0);
    });

    expect(result.current.items).toHaveLength(0);
  });

  it('elimina el producto si la cantidad es negativa', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 3);
    });

    act(() => {
      result.current.actualizarCantidad(1, -1);
    });

    expect(result.current.items).toHaveLength(0);
  });

  // ========== TEST DE VACIAR CARRITO ==========
  it('vacía el carrito completamente', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 2);
      result.current.agregarItem(mockProducto2, 3);
      result.current.agregarItem(mockProducto3, 1);
    });

    expect(result.current.items).toHaveLength(3);

    act(() => {
      result.current.vaciarCarrito();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.cantidadTotal).toBe(0);
    expect(result.current.subtotal).toBe(0);
  });

  // ========== TESTS DE CÁLCULO DE CANTIDAD TOTAL ==========
  it('calcula correctamente la cantidad total de items', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 2);
      result.current.agregarItem(mockProducto2, 3);
      result.current.agregarItem(mockProducto3, 1);
    });

    expect(result.current.cantidadTotal).toBe(6);
  });

  it('actualiza la cantidad total al modificar items', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 2);
    });

    expect(result.current.cantidadTotal).toBe(2);

    act(() => {
      result.current.actualizarCantidad(1, 5);
    });

    expect(result.current.cantidadTotal).toBe(5);
  });

  // ========== TESTS DE CÁLCULO DE SUBTOTAL ==========
  it('calcula correctamente el subtotal del carrito', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 2); // 599990 * 2 = 1199980
      result.current.agregarItem(mockProducto2, 1); // 549990 * 1 = 549990
    });

    expect(result.current.subtotal).toBe(1749970);
  });

  it('actualiza el subtotal al cambiar cantidades', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto3, 1); // 59990 * 1 = 59990
    });

    expect(result.current.subtotal).toBe(59990);

    act(() => {
      result.current.actualizarCantidad(3, 3); // 59990 * 3 = 179970
    });

    expect(result.current.subtotal).toBe(179970);
  });

  it('subtotal es 0 cuando el carrito está vacío', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    expect(result.current.subtotal).toBe(0);
  });
});

describe('CarritoContext - Tests de Integración', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  // ========== TEST DE PERSISTENCIA EN LOCALSTORAGE ==========
  it('guarda el carrito en localStorage al agregar items', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 2);
    });

    expect(localStorageMock.setItem).toHaveBeenCalled();
    
    // Obtener la última llamada
    const calls = localStorageMock.setItem.mock.calls;
    const lastCall = calls[calls.length - 1];
    expect(lastCall[0]).toBe('carrito');
    
    const parsedData = JSON.parse(lastCall[1]);
    expect(parsedData).toHaveLength(1);
    expect(parsedData[0].id).toBe(1);
    expect(parsedData[0].cantidad).toBe(2);
  });

  it('actualiza localStorage al modificar el carrito', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    act(() => {
      result.current.actualizarCantidad(1, 5);
    });

    const lastCall = localStorageMock.setItem.mock.calls[localStorageMock.setItem.mock.calls.length - 1];
    const parsedData = JSON.parse(lastCall[1]);
    
    expect(parsedData[0].cantidad).toBe(5);
  });

  it('actualiza localStorage al eliminar items', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
      result.current.agregarItem(mockProducto2, 1);
    });

    act(() => {
      result.current.eliminarItem(1);
    });

    const lastCall = localStorageMock.setItem.mock.calls[localStorageMock.setItem.mock.calls.length - 1];
    const parsedData = JSON.parse(lastCall[1]);
    
    expect(parsedData).toHaveLength(1);
    expect(parsedData[0].id).toBe(2);
  });

  it('guarda carrito vacío en localStorage al vaciar', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
    });

    act(() => {
      result.current.vaciarCarrito();
    });

    const lastCall = localStorageMock.setItem.mock.calls[localStorageMock.setItem.mock.calls.length - 1];
    const parsedData = JSON.parse(lastCall[1]);
    
    expect(parsedData).toEqual([]);
  });

  // ========== TEST DE FLUJO COMPLETO ==========
  it('maneja un flujo completo de compra', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    // Agregar productos
    act(() => {
      result.current.agregarItem(mockProducto1, 1);
      result.current.agregarItem(mockProducto2, 2);
      result.current.agregarItem(mockProducto3, 3);
    });

    expect(result.current.items).toHaveLength(3);
    expect(result.current.cantidadTotal).toBe(6);

    // Modificar cantidades
    act(() => {
      result.current.actualizarCantidad(2, 1);
    });

    expect(result.current.cantidadTotal).toBe(5);

    // Eliminar un producto
    act(() => {
      result.current.eliminarItem(3);
    });

    expect(result.current.items).toHaveLength(2);
    expect(result.current.cantidadTotal).toBe(2);

    // Calcular total
    const totalEsperado = (599990 * 1) + (549990 * 1);
    expect(result.current.subtotal).toBe(totalEsperado);

    // Finalizar compra (vaciar carrito)
    act(() => {
      result.current.vaciarCarrito();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.cantidadTotal).toBe(0);
    expect(result.current.subtotal).toBe(0);
  });

  // ========== TEST DE MÚLTIPLES OPERACIONES ==========
  it('mantiene consistencia después de múltiples operaciones', () => {
    const { result } = renderHook(() => useCarrito(), {
      wrapper: CarritoProvider,
    });

    act(() => {
      result.current.agregarItem(mockProducto1, 1);
      result.current.agregarItem(mockProducto1, 1);
      result.current.agregarItem(mockProducto1, 1);
    });

    expect(result.current.items[0].cantidad).toBe(3);

    act(() => {
      result.current.actualizarCantidad(1, 10);
      result.current.actualizarCantidad(1, 5);
    });

    expect(result.current.items[0].cantidad).toBe(5);

    act(() => {
      result.current.agregarItem(mockProducto2, 2);
      result.current.eliminarItem(1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe(2);
    expect(result.current.cantidadTotal).toBe(2);
  });
});
