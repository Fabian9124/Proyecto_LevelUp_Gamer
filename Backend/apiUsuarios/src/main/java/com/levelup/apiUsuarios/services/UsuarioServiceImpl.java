package com.levelup.apiUsuarios.services;

import com.levelup.apiUsuarios.entities.Usuario;
import com.levelup.apiUsuarios.entities.Rol;
import com.levelup.apiUsuarios.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    @Transactional(readOnly = true)
    public Usuario autenticar(String correoUsuario, String contrasena) {
        if (correoUsuario == null || contrasena == null) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.UNAUTHORIZED, "Credenciales inválidas");
        }
        com.levelup.apiUsuarios.entities.Usuario usuario = usuarioRepository.findByCorreoUsuario(correoUsuario)
                .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.UNAUTHORIZED, "Credenciales inválidas"));

        if (!usuario.isActivo()) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.FORBIDDEN, "Cuenta desactivada");
        }

        // Comparar contraseña en texto plano con hash almacenado
        if (!passwordEncoder.matches(contrasena, usuario.getContrasena())) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.UNAUTHORIZED, "Credenciales inválidas");
        }

        // Crear copia segura sin contraseña para devolver
        com.levelup.apiUsuarios.entities.Usuario safe = new com.levelup.apiUsuarios.entities.Usuario();
        safe.setId(usuario.getId());
        safe.setNombre(usuario.getNombre());
        safe.setApellido(usuario.getApellido());
        safe.setRut(usuario.getRut());
        safe.setCorreoUsuario(usuario.getCorreoUsuario());
        safe.setTelefono(usuario.getTelefono());
        safe.setFechaNacimiento(usuario.getFechaNacimiento());
        safe.setDireccion(usuario.getDireccion());
        safe.setRegion(usuario.getRegion());
        safe.setComuna(usuario.getComuna());
        safe.setAceptaTerminos(usuario.isAceptaTerminos());
        safe.setActivo(usuario.isActivo());
        safe.setRol(usuario.getRol());

        return safe;
    }

    @Override
    @Transactional
    public Usuario guardarUsuario(Usuario usuario) {
        // Encriptar contraseña si viene sin hashear
        if (usuario.getContrasena() != null && !isBCryptHash(usuario.getContrasena())) {
            usuario.setContrasena(passwordEncoder.encode(usuario.getContrasena()));
        }
        return usuarioRepository.save(usuario);
    }

    @Override
    @Transactional
    public Usuario crearCliente(Usuario usuario) {
        // Validar que el correo no exista
        if (usuarioRepository.existsByCorreoUsuario(usuario.getCorreoUsuario())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El correo ya está registrado");
        }

        // Asignar rol CLIENTE y activar
        usuario.setRol(Rol.CLIENTE);
        usuario.setActivo(true);

        // Encriptar contraseña si viene sin hashear
        if (usuario.getContrasena() != null && !isBCryptHash(usuario.getContrasena())) {
            usuario.setContrasena(passwordEncoder.encode(usuario.getContrasena()));
        }

        return usuarioRepository.save(usuario);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Usuario> obtenerTodos() {
        return (List<Usuario>) usuarioRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Usuario obtenerPorId(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));
    }

    @Override
    @Transactional
    public Usuario cambiarEstado(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));

        // Alternar el estado activo/inactivo
        usuario.setActivo(!usuario.isActivo());

        return usuarioRepository.save(usuario);
    }

    @Override
    @Transactional
    public Usuario modificarUsuario(Long id, Usuario usuarioActualizado) {
        Usuario usuarioExistente = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));

        if (usuarioActualizado.getNombre() != null) {
            usuarioExistente.setNombre(usuarioActualizado.getNombre());
        }

        if (usuarioActualizado.getApellido() != null) {
            usuarioExistente.setApellido(usuarioActualizado.getApellido());
        }

        if (usuarioActualizado.getRut() != null) {
            usuarioExistente.setRut(usuarioActualizado.getRut());
        }

        if (usuarioActualizado.getCorreoUsuario() != null) {
            usuarioExistente.setCorreoUsuario(usuarioActualizado.getCorreoUsuario());
        }

        if (usuarioActualizado.getTelefono() != null) {
            usuarioExistente.setTelefono(usuarioActualizado.getTelefono());
        }

        if (usuarioActualizado.getFechaNacimiento() != null) {
            usuarioExistente.setFechaNacimiento(usuarioActualizado.getFechaNacimiento());
        }

        if (usuarioActualizado.getContrasena() != null) {
            // Solo actualizar la contraseña si viene distinta y no está hasheada
            String nueva = usuarioActualizado.getContrasena();
            if (!isBCryptHash(nueva)) {
                usuarioExistente.setContrasena(passwordEncoder.encode(nueva));
            } else {
                usuarioExistente.setContrasena(nueva);
            }
        }

        if (usuarioActualizado.getDireccion() != null) {
            usuarioExistente.setDireccion(usuarioActualizado.getDireccion());
        }

        if (usuarioActualizado.getRegion() != null) {
            usuarioExistente.setRegion(usuarioActualizado.getRegion());
        }

        if (usuarioActualizado.getComuna() != null) {
            usuarioExistente.setComuna(usuarioActualizado.getComuna());
        }

        if (usuarioActualizado.getRol() != null) {
            usuarioExistente.setRol(usuarioActualizado.getRol());
        }

        // Si aceptaTerminos es Boolean, solo lo actualiza si viene distinto
        if (usuarioActualizado.isAceptaTerminos() != usuarioExistente.isAceptaTerminos()) {
            usuarioExistente.setAceptaTerminos(usuarioActualizado.isAceptaTerminos());
        }

        return usuarioRepository.save(usuarioExistente);
    }

    //Contador de clientes
    @Override
    @Transactional(readOnly = true)
    public long contarClientes() {
        return usuarioRepository.countByRol(Rol.CLIENTE);
    }

    /**
     * Detecta si una cadena parece ser un hash BCrypt (prefijos $2a$ / $2b$ /
     * $2y$).
     * Esto evita hashear dos veces una contraseña ya encriptada.
     */

    //Método auxiliar para verificar si una cadena es un hash BCrypt
    private boolean isBCryptHash(String value) {
        if (value == null)
            return false;
        return value.startsWith("$2a$") || value.startsWith("$2b$") || value.startsWith("$2y$");
    }
}