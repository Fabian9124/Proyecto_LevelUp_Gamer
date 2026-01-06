package com.levelup.apiUsuarios.repositories;


import com.levelup.apiUsuarios.entities.Rol;
import com.levelup.apiUsuarios.entities.Usuario;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends CrudRepository<Usuario, Long> {

    Optional<Usuario> findByCorreoUsuario(String correoUsuario);

    boolean existsByCorreoUsuario(String correoUsuario);

    // Método para contar usuarios por rol
    long countByRol(Rol rol);
}