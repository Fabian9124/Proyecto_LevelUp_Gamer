package com.levelup.apiUsuarios.auth;

import com.levelup.apiUsuarios.security.JwtUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Auth", description = "Endpoints de autenticación")
@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/auth")
public class AuthController {

	private final AuthenticationManager authManager;
	private final UserDetailsService uds;
	private final JwtUtils jwtUtils;

	public AuthController(AuthenticationManager am,
						    UserDetailsService uds,
						    JwtUtils jwtUtils) {
		this.authManager = am;
		this.uds = uds;
		this.jwtUtils = jwtUtils;
	}

	@Operation(summary = "Login", description = "Autentica un usuario y devuelve un JWT")
	@ApiResponses({
		@ApiResponse(responseCode = "200", description = "Token devuelto"),
		@ApiResponse(responseCode = "401", description = "Credenciales inválidas")
	})
	@PostMapping("/login")
	public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest req) {

		authManager.authenticate(
			new UsernamePasswordAuthenticationToken(req.username(), req.password())
		);

		UserDetails user = uds.loadUserByUsername(req.username());

		String token = jwtUtils.generateToken(user.getUsername()); // se genera el token

		return ResponseEntity.ok(new AuthResponse(token));
	}
}
