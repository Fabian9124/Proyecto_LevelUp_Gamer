package com.levelup.apiContacto.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.levelup.apiContacto.entities.Contacto;
import com.levelup.apiContacto.services.ContactoService;

import io.swagger.v3.oas.annotations.Operation;

@CrossOrigin(origins = "http://localhost:5173")

@RestController
@RequestMapping("/api/contactos")
public class ContactoController {

    @Autowired
    private ContactoService contactoService;

    @Operation(summary = "Crear un nuevo mensaje de contacto", description = "Crea un nuevo mensaje de contacto con los detalles proporcionados.")
    @PostMapping
    public ResponseEntity<Contacto> crearContacto(@RequestBody Contacto contacto) {
        Contacto nuevoContacto = contactoService.guardarContacto(contacto);
        return ResponseEntity.ok(nuevoContacto);
    }

    @Operation(summary = "Obtener un mensaje de contacto por ID", description = "Recupera un mensaje de contacto específico utilizando su ID único.")
    @GetMapping("/{id}")
    public ResponseEntity<Contacto> obtenerContactoPorId(@PathVariable Long id) {
        Contacto contacto = contactoService.obtenerContactoPorId(id);
        if (contacto != null) {
            return ResponseEntity.ok(contacto);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Obtener todos los mensajes de contacto", description = "Recupera una lista de todos los mensajes de contacto almacenados.")
    @GetMapping
    public ResponseEntity<List<Contacto>> obtenerTodosLosContactos() {
        List<Contacto> contactos = contactoService.obtenerTodosLosContactos();
        return ResponseEntity.ok(contactos);
    }

    @Operation(summary = "Eliminar un mensaje de contacto", description = "Elimina un mensaje de contacto específico utilizando su ID único.")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarContacto(@PathVariable Long id) {
        contactoService.eliminarContacto(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Contar el total de mensajes de contacto", description = "Devuelve el número total de mensajes de contacto almacenados.")
    @GetMapping("/count")
    public ResponseEntity<Long> contarContactos() {
        Long totalContactos = contactoService.contarContactos();
        return ResponseEntity.ok(totalContactos);
    }

}
