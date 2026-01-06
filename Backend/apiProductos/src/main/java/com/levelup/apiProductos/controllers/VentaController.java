package com.levelup.apiProductos.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.levelup.apiProductos.entities.DTOs.VentaCrearDTO;
import com.levelup.apiProductos.entities.DTOs.VentaDTO;
import com.levelup.apiProductos.services.VentaService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/ventas")
@RequiredArgsConstructor
@Validated
@Tag(name = "Ventas", description = "Endpoints para gestión de ventas y boletas. Requieren autenticación JWT.")
public class VentaController {
    
    private final VentaService ventaService;

    @Operation(summary = "Crear una nueva venta", 
               description = "Crea una venta validando stock, descontando inventario y generando boleta automáticamente. Requiere JWT token del usuario autenticado en el header Authorization: Bearer {token}")
    @PostMapping
    public ResponseEntity<?> crearVenta(@Valid @RequestBody VentaCrearDTO dto) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        // Validar que el usuario esté autenticado
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getName())) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Unauthorized");
            error.put("message", "Debe iniciar sesión para realizar una compra. Incluya el token JWT en el header: Authorization: Bearer {token}");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
        
        try {
            String email = auth.getName();
            VentaDTO venta = ventaService.crearVenta(email, dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(venta);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Bad Request");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @Operation(summary = "Obtener mis ventas", 
               description = "Obtiene todas las ventas del usuario autenticado con sus items y boletas. Requiere JWT token.")
    @GetMapping("/mias")
    public ResponseEntity<?> obtenerMisVentas() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getName())) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Unauthorized");
            error.put("message", "Debe iniciar sesión para ver sus compras");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
        
        String email = auth.getName();
        List<VentaDTO> ventas = ventaService.obtenerMisVentas(email);
        return ResponseEntity.ok(ventas);
    }

    @Operation(summary = "Obtener una venta por ID", 
               description = "Obtiene los detalles completos de una venta específica incluyendo items y boleta. Requiere JWT token.")
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerVenta(@PathVariable Long id) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getName())) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Unauthorized");
            error.put("message", "Debe iniciar sesión para ver los detalles de una venta");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
        
        try {
            VentaDTO venta = ventaService.obtenerVenta(id);
            return ResponseEntity.ok(venta);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Not Found");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @Operation(summary = "Obtener todas las ventas", 
               description = "Obtiene todas las ventas registradas en el sistema con sus items y boletas. Endpoint para administradores. Requiere JWT token.")
    @GetMapping
    public ResponseEntity<?> obtenerTodasVentas() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getName())) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Unauthorized");
            error.put("message", "Debe iniciar sesión para ver todas las ventas");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
        
        List<VentaDTO> ventas = ventaService.obtenerTodasVentas();
        return ResponseEntity.ok(ventas);
    }
}
