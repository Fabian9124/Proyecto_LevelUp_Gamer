package com.levelup.apiProductos.services;

import com.levelup.apiProductos.entities.Producto;
import com.levelup.apiProductos.repositories.ProductoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;


class ProductoServiceImplTest {

    @InjectMocks
    private ProductoServiceImpl productoService;

    @Mock
    private ProductoRepository productoRepository;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void obtenerActivos() {
        Producto p1 = new Producto();
        p1.setEstado(true);

        Producto p2 = new Producto();
        p2.setEstado(false);

        Producto p3 = new Producto();
        p3.setEstado(true);

        when(productoRepository.findAll()).thenReturn(Arrays.asList(p1, p2, p3));

        List<Producto> activos = productoService.obtenerActivos();

        assertEquals(2, activos.size(), "Debe retornar solo los productos activos");
        assertTrue(activos.contains(p1));
        assertTrue(activos.contains(p3));
        assertFalse(activos.contains(p2));
    }

    @Test
    void obtenerActivosVacia() {
        when(productoRepository.findAll()).thenReturn(Collections.emptyList());

        List<Producto> activos = productoService.obtenerActivos();

        assertNotNull(activos);
        assertTrue(activos.isEmpty());
    }

    @Test
    void contar() {
        when(productoRepository.count()).thenReturn(5L);

        Long total = productoService.contarProductos();

        assertEquals(5L, total);
    }

    @Test
    void cambiarEstado() {
        Producto p = new Producto();
        p.setEstado(true);
        p.setId(1L);

        when(productoRepository.findById(1L)).thenReturn(Optional.of(p));
        when(productoRepository.save(p)).thenReturn(p);

        productoService.switchEstado(1L);

        assertFalse(p.getEstado(), "El estado debe haber cambiado a false");
        verify(productoRepository).save(p);
    }
}