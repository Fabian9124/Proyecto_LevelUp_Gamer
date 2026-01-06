package com.levelup.apiUsuarios.security;

import com.levelup.apiUsuarios.entities.Usuario;
import com.levelup.apiUsuarios.repositories.UsuarioRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {

	private final UsuarioRepository usuarioRepo;

	public CustomUserDetailsService(UsuarioRepository usuarioRepo) {
		this.usuarioRepo = usuarioRepo;
	}

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		Usuario usuario = usuarioRepo.findByCorreoUsuario(username)
				.orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado: " + username));

		var authorities = List.of(new SimpleGrantedAuthority("ROLE_" + usuario.getRol().name()));

		return new org.springframework.security.core.userdetails.User(
				usuario.getCorreoUsuario(),
				usuario.getContrasena(),
				usuario.isActivo(),
				true,
				true,
				true,
				authorities
		);
	}
}
