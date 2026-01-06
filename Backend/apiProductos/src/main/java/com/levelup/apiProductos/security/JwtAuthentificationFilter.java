package com.levelup.apiProductos.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.HttpHeaders;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import org.springframework.lang.NonNull;

import java.io.IOException;

@Component
public class JwtAuthentificationFilter extends OncePerRequestFilter {

	private final JwtUtils jwtUtils;
	private final UserDetailsService userDetailsService;

	public JwtAuthentificationFilter(JwtUtils jwtUtils, UserDetailsService uds) {
		this.jwtUtils = jwtUtils;
		this.userDetailsService = uds;
	}

	@Override
	protected boolean shouldNotFilter(@NonNull HttpServletRequest request) {
		String path = request.getServletPath();
		// No filtrar endpoints públicos de productos y categorías
		// Swagger también es público
		return path.startsWith("/api/productos") || 
		       path.startsWith("/api/categorias") ||
		       path.startsWith("/swagger-ui") ||
		       path.startsWith("/v3/api-docs");
	}

	@Override
	protected void doFilterInternal(
		   @NonNull HttpServletRequest request,
			@NonNull HttpServletResponse response,
			@NonNull FilterChain chain
	) throws ServletException, IOException {

		String header = request.getHeader(HttpHeaders.AUTHORIZATION);
		
		// Si no hay header o no comienza con Bearer, dejar pasar
		// Spring Security se encargará de rechazar si el endpoint requiere autenticación
		if (header == null || !header.startsWith("Bearer ")) {
			chain.doFilter(request, response);
			return;
		}

		String token = header.substring(7);

		// Validar el token
		if (!jwtUtils.validateToken(token)) {
			// Token inválido o expirado, no establecer autenticación
			// Spring Security rechazará la petición si el endpoint requiere autenticación
			chain.doFilter(request, response);
			return;
		}

		// Extraer username (email) del token
		String username = jwtUtils.getUsernameFromToken(token);

		// Cargar los detalles del usuario
		UserDetails user = userDetailsService.loadUserByUsername(username);

		// Crear el objeto de autenticación
		var auth = new UsernamePasswordAuthenticationToken(
				user,
				null,
				user.getAuthorities()
		);

		auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

		// Establecer la autenticación en el contexto de seguridad
		SecurityContextHolder.getContext().setAuthentication(auth);

		chain.doFilter(request, response);
	}
}
