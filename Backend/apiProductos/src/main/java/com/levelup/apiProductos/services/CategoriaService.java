package com.levelup.apiProductos.services;

import java.util.List;

import com.levelup.apiProductos.entities.Categoria;

public interface CategoriaService {
    
    Categoria crear(Categoria categoria);
    Categoria obtenerPorId(Long id);
    List<Categoria> obtenerTodas();

}
