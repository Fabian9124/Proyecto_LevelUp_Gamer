package com.levelup.apiProductos.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.levelup.apiProductos.entities.Categoria;
import com.levelup.apiProductos.repositories.CategoriaRepository;

@Service
public class CategoriaServiceImpl implements CategoriaService {

    @Autowired
    private CategoriaRepository categoriaRepository;

    @Override
    public Categoria crear(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    @Override
    public Categoria obtenerPorId(Long id) {
        return categoriaRepository.findById(id)
                                 .orElseThrow(() -> new RuntimeException("Categoria no encontrada"));
    }

    @Override
    public List<Categoria> obtenerTodas() {
        return (List<Categoria>) categoriaRepository.findAll();
    }


}
