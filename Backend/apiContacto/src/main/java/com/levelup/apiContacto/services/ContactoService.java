package com.levelup.apiContacto.services;

import java.util.List;


import com.levelup.apiContacto.entities.Contacto;


public interface ContactoService {
    Contacto guardarContacto(Contacto contacto);
    List<Contacto> obtenerTodosLosContactos();
    Contacto obtenerContactoPorId(Long id);
    void eliminarContacto(Long id);
    Long contarContactos();
}
