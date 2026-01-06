package com.levelup.apiProductos.services;

import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import com.levelup.apiProductos.entities.Producto;


public interface ProductoService {
    
    Producto crear(Producto unProducto, MultipartFile imagen);
    Producto obtenerPorId(Long id);    
    List<Producto> obtenerTodos();
    void switchEstado(Long id);
    Producto actualizar(Long id, Producto productoActualizado);
    List<Producto> obtenerActivos();
    Long contarProductos();
    
    

     
}
