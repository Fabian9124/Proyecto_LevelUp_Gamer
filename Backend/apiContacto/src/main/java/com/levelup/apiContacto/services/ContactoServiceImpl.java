package com.levelup.apiContacto.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.levelup.apiContacto.entities.Contacto;
import com.levelup.apiContacto.repositories.ContactoRepository;

@Service
public class ContactoServiceImpl implements ContactoService {
    
    @Autowired
    private ContactoRepository contactoRepository;

    @Override
    public Contacto guardarContacto(Contacto contacto) {
        return contactoRepository.save(contacto);
    }

    @Override
    public List<Contacto> obtenerTodosLosContactos() {
        return (List<Contacto>) contactoRepository.findAll();
    }

    @Override
    public Contacto obtenerContactoPorId(Long id) {
        return contactoRepository.findById(id).orElse(null);
    }

    @Override
    public void eliminarContacto(Long id) {
        contactoRepository.deleteById(id);
    }

    @Override
    public Long contarContactos() {
        return contactoRepository.count();
    }

}
