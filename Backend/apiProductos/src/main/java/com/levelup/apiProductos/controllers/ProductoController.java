package com.levelup.apiProductos.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.levelup.apiProductos.entities.Producto;
import com.levelup.apiProductos.services.ProductoService;

import io.swagger.v3.oas.annotations.Operation;

@CrossOrigin(origins = "http://localhost:5173")

@RequestMapping("/api/productos")
@RestController
public class ProductoController {
    
    @Autowired
    private ProductoService productoService;

    @Operation(summary = "Crear un nuevo producto", description = "El administrador puede crear un nuevo producto con una imagen asociada")
    @PostMapping
    public ResponseEntity<Producto> crearProducto(
        @RequestPart("producto") Producto producto,
        @RequestPart("imagen") MultipartFile imagen) {
        Producto nuevoProducto = productoService.crear(producto, imagen);
        return ResponseEntity.ok(nuevoProducto);
    }   

    @Operation(summary = "Obtener un producto por ID", description = "El administrador puede obtener los detalles de un producto específico por su ID")
    @GetMapping("/producto/{id}")
    public ResponseEntity<Producto> obtenerProductoPorId(@PathVariable Long id) {
        Producto producto = productoService.obtenerPorId(id);
        return ResponseEntity.ok(producto);
    }

    @Operation(summary = "Listar todos los productos", description = "El administrador puede ver todos los productos registrados")
    @GetMapping
    public ResponseEntity<List<Producto>> obtenerTodos(){
        List<Producto> productos = productoService.obtenerTodos();
        return ResponseEntity.ok(productos);
    }

    @Operation(summary = "Cambiar estado activo/inactivo de un producto", description = "El administrador puede activar o desactivar un producto")
    @PatchMapping("/producto/{id}")
    public ResponseEntity<Void> cambiarEstado(@PathVariable Long id) {
        productoService.switchEstado(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Actualizar un producto", description = "El administrador puede actualizar los detalles de un producto existente")
    @PutMapping("/{id}")
    public ResponseEntity<Producto> actualizarProducto(@PathVariable Long id, @RequestBody Producto productoActualizado) {
        Producto producto = productoService.actualizar(id, productoActualizado);
        return ResponseEntity.ok(producto);
    }

    @GetMapping("/activos")
    public ResponseEntity<List<Producto>> obtenerProductosActivos() {
        List<Producto> productosActivos = productoService.obtenerActivos();
        return ResponseEntity.ok(productosActivos);
    }
    

    @GetMapping("/contar")
    public ResponseEntity<Long> contarProductos() {
        Long cantidad = productoService.contarProductos();
        return ResponseEntity.ok(cantidad);
    }

}
