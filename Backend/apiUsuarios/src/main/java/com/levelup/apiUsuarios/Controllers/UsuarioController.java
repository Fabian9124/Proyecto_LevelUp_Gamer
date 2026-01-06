package com.levelup.apiUsuarios.Controllers;

import com.levelup.apiUsuarios.entities.Usuario;
import com.levelup.apiUsuarios.entities.Rol;
import com.levelup.apiUsuarios.services.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/usuarios")
@Tag(name = "Usuarios", description = "Endpoints para gestión de usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Operation(summary = "Registrar un cliente", description = "Permite crear un nuevo usuario con rol CLIENTE")
    @PostMapping("/cliente")
    public ResponseEntity<Usuario> registrarCliente(
            @Validated(Usuario.Cliente.class) @RequestBody Usuario usuario) {
        Usuario creado = usuarioService.crearCliente(usuario);
        return ResponseEntity.ok(creado);
    }

    @Operation(summary = "Registrar un administrador", description = "El administrador puede crear un nuevo usuario con rol ADMIN")
    @PostMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Usuario> registrarAdmin(
            @Validated(Usuario.Admin.class) @RequestBody Usuario usuario) {
        usuario.setRol(Rol.ADMIN);
        Usuario guardado = usuarioService.guardarUsuario(usuario);
        return ResponseEntity.ok(guardado);
    }

    @Operation(summary = "Listar todos los usuarios", description = "El administrador puede ver todos los usuarios registrados")
    @GetMapping("/")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Usuario>> listarUsuarios() {
        List<Usuario> usuarios = usuarioService.obtenerTodos();
        return ResponseEntity.ok(usuarios);
    }

    @Operation(summary = "Obtener un usuario por ID", description = "El administrador puede obtener los detalles de un usuario específico por su ID como también el usuario CLIENTE puede ver su propia información teniendo acceso solo de su ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or @securityService.isSelf(#id)")
    public ResponseEntity<Usuario> obtenerUsuario(@PathVariable Long id) {
        Usuario usuario = usuarioService.obtenerPorId(id);
        return ResponseEntity.ok(usuario);
    }

    @Operation(summary = "Cambiar estado activo/inactivo de un usuario", description = "El administrador puede activar o desactivar un usuario")
    @PatchMapping("/{id}/cambiar-estado")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Usuario> cambiarEstado(@PathVariable Long id) {
        Usuario usuario = usuarioService.cambiarEstado(id);
        return ResponseEntity.ok(usuario);
    }

    @Operation(summary = "Modificar datos de un usuario", description = "El administrador puede modificar los datos de un usuario existente como también el usuario CLIENTE puede modificar su propia información teniendo acceso solo de su ID")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or @securityService.isSelf(#id)")
    public Usuario modificarUsuario(@PathVariable Long id, @RequestBody Usuario usuarioActualizado) {
        return usuarioService.modificarUsuario(id, usuarioActualizado);
    }

    @Operation(summary = "Contar clientes registrados", description = "Devuelve la cantidad total de usuarios con rol CLIENTE en el sistema")
    @GetMapping("/clientes/count")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Long> contarClientes() {
        long cantidadClientes = usuarioService.contarClientes();
        return ResponseEntity.ok(cantidadClientes);
    }

    @Operation(summary = "Autenticar usuario", description = "Autentica un usuario por correo y contraseña")
    @PostMapping("/authenticate")
    public ResponseEntity<com.levelup.apiUsuarios.entities.Usuario> authenticate(@RequestBody Map<String, String> body) {
        String correo = body.get("correoUsuario");
        String contrasena = body.get("contrasena");
        com.levelup.apiUsuarios.entities.Usuario usuario = usuarioService.autenticar(correo, contrasena);
        return ResponseEntity.ok(usuario);
    }
}
