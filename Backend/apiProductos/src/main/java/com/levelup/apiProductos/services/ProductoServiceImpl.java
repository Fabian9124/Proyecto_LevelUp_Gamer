package com.levelup.apiProductos.services;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.levelup.apiProductos.entities.Producto;
import com.levelup.apiProductos.repositories.ProductoRepository;

@Service
public class ProductoServiceImpl implements ProductoService{
    
    @Autowired
    private ProductoRepository productoRepository;

    private static final String UPLOAD_DIR = "src/main/resources/static/imagenes/";
    

    @Override
    public Producto crear(Producto unProducto, MultipartFile imagen) {
        
        try {
            if (imagen != null && !imagen.isEmpty()) {
                String nombreArchivo = System.currentTimeMillis() + "_" + imagen.getOriginalFilename();
                Path carpeta = Paths.get(UPLOAD_DIR);

                if (!Files.exists(carpeta)) {
                    Files.createDirectories(carpeta);
                }

                Path rutaImagen = carpeta.resolve(nombreArchivo);
                Files.write(rutaImagen, imagen.getBytes());
                unProducto.setImagen(nombreArchivo);
            }
            
            return productoRepository.save(unProducto);
        } catch (IOException e) {
            throw new RuntimeException("Error al guardar la imagen: " + e.getMessage(), e);
        }
    }


    @Override
    public Producto obtenerPorId(Long id) {
        return productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado con ID: " + id));
    }

    @Override
    public List<Producto> obtenerTodos() {
        List<Producto> productos = (List<Producto>) productoRepository.findAll();
        return productos;
    }

    @Override
    public void switchEstado (Long id) {
        Producto producto = obtenerPorId(id);
        producto.setEstado(!producto.getEstado());
        productoRepository.save(producto);
    }

    @Override
    public Producto actualizar(Long id, Producto productoActualizado) {
        Producto productoExistente = obtenerPorId(id);
        
        if (productoActualizado.getNombre() != null) {
            productoExistente.setNombre(productoActualizado.getNombre());
        }

        if (productoActualizado.getDescripcion() != null) {
            productoExistente.setDescripcion(productoActualizado.getDescripcion());
        }

        if (productoActualizado.getPrecio() != null) {
            productoExistente.setPrecio(productoActualizado.getPrecio());
        }

        if (productoActualizado.getStock() != null) {
            productoExistente.setStock(productoActualizado.getStock());
        }

        return productoRepository.save(productoExistente);
    }

    @Override
    public List<Producto> obtenerActivos() {
        List<Producto> productosActivos = new ArrayList<>();
        List<Producto> productos = obtenerTodos();
        for (Producto p : productos) {
            if (p.getEstado() == true) {
                productosActivos.add(p);
            }
        }
        return productosActivos;
    }

    @Override
    public Long contarProductos() {
        return productoRepository.count();
    }
}
