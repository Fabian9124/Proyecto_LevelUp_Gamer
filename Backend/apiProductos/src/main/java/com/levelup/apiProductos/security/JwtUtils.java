package com.levelup.apiProductos.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.function.Function;

@Component
public class JwtUtils {

	@Value("${jwt.secret}")
	private String secret;

	@Value("${jwt.clockSkew:0}")
	private long clockSkewMs;

	private Key getSigningKey() {
		try {
			byte[] keyBytes = Decoders.BASE64.decode(secret);
			return Keys.hmacShaKeyFor(keyBytes);
		} catch (IllegalArgumentException e) {
			byte[] keyBytes = secret.getBytes(StandardCharsets.UTF_8);
			return Keys.hmacShaKeyFor(keyBytes);
		}
	}

	private Claims parseAllClaims(String token) {
		var parser = Jwts.parserBuilder()
				.setSigningKey(getSigningKey())
				.setAllowedClockSkewSeconds(clockSkewMs / 1000)
				.build();
		return parser.parseClaimsJws(token).getBody();
	}

	public <T> T extractClaim(String token, Function<Claims, T> resolver) {
		return resolver.apply(parseAllClaims(token));
	}

	public String getUsernameFromToken(String token) {
		return extractClaim(token, Claims::getSubject);
	}

	public boolean validateToken(String token) {
		try {
			parseAllClaims(token);
			return true;
		} catch (ExpiredJwtException e) {
			return false;
		} catch (SignatureException e) {
			return false;
		} catch (MalformedJwtException | UnsupportedJwtException | IllegalArgumentException e) {
			return false;
		}
	}
}
