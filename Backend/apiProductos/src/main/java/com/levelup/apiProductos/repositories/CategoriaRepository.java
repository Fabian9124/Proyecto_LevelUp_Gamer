package com.levelup.apiProductos.repositories;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.levelup.apiProductos.entities.Categoria;

@Repository
public interface CategoriaRepository extends CrudRepository<Categoria, Long> {
    
}
