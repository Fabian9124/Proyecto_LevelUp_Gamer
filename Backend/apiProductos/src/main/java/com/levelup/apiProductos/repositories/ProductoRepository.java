package com.levelup.apiProductos.repositories;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.levelup.apiProductos.entities.Producto;

@Repository
public interface ProductoRepository extends CrudRepository<Producto, Long> {
    
}
