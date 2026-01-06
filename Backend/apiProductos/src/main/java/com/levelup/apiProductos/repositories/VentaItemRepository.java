package com.levelup.apiProductos.repositories;

import org.springframework.data.repository.CrudRepository;

import com.levelup.apiProductos.entities.VentaItem;

public interface VentaItemRepository extends CrudRepository<VentaItem, Long> {
    
}
