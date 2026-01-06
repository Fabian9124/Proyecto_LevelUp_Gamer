package com.levelup.apiUsuarios.services;

import com.levelup.apiUsuarios.entities.Usuario;
import java.util.List;


public interface UsuarioService {

    // Guardar cualquier usuario (admin o cliente)
    Usuario guardarUsuario(Usuario usuario);

    // Crear un cliente con rol CLIENTE por defecto
    Usuario crearCliente(Usuario usuario);

    // Listar todos los usuarios
    List<Usuario> obtenerTodos();

    // Obtener usuario por ID
    Usuario obtenerPorId(Long id);

    // Cambiar estado activo/inactivo
    Usuario cambiarEstado(Long id);

    // Modificar usuario
    Usuario modificarUsuario(Long id, Usuario usuarioActualizado); 

    // Contar cantidad de clientes
    long contarClientes();

    // Autentica un usuario por correo y contraseña (devuelve usuario si OK)
    Usuario autenticar(String correoUsuario, String contrasena);
}