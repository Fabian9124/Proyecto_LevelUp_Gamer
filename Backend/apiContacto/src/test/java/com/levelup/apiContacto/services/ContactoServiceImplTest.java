package com.levelup.apiContacto.services;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import com.levelup.apiContacto.entities.Contacto;
import com.levelup.apiContacto.repositories.ContactoRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ContactoServiceImplTest {

    @Mock
    private ContactoRepository contactoRepository;

    @InjectMocks
    private ContactoServiceImpl servicio;

    @Test
    void testObtenerTodos() {
        Contacto c1 = mock(Contacto.class);
        Contacto c2 = mock(Contacto.class);
        List<Contacto> expected = Arrays.asList(c1, c2);

        when(contactoRepository.findAll()).thenReturn(expected);

        List<Contacto> actual = servicio.obtenerTodosLosContactos();

        assertSame(expected, actual, "El servicio debe devolver exactamente la lista proporcionada por el repositorio");
        assertEquals(2, actual.size());
        verify(contactoRepository).findAll();
    }

    @Test
    void testObtenerTodosVacio() {
        when(contactoRepository.findAll()).thenReturn(Collections.emptyList());

        List<Contacto> actual = servicio.obtenerTodosLosContactos();

        assertNotNull(actual);
        assertTrue(actual.isEmpty());
        verify(contactoRepository).findAll();
    }
}