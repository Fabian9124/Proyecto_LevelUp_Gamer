package com.levelup.apiProductos.repositories;

import org.springframework.data.repository.CrudRepository;

import com.levelup.apiProductos.entities.Boleta;

public interface BoletaRepository extends CrudRepository<Boleta, Long> {
    
}
