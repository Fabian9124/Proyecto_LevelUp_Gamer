package com.levelup.apiContacto.repositories;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.levelup.apiContacto.entities.Contacto;

@Repository
public interface ContactoRepository extends CrudRepository<Contacto, Long> {

}
