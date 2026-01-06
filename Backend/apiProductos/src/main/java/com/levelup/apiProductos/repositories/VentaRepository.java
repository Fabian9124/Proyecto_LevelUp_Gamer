package com.levelup.apiProductos.repositories;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.levelup.apiProductos.entities.Venta;

@Repository
public interface VentaRepository extends CrudRepository<Venta, Long> {
    List<Venta> findByEmailUsuario(String email);
}
