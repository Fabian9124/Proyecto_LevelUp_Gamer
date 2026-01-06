package com.levelup.apiProductos.security;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class SimpleUserDetailsService implements UserDetailsService {
    
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // Servicio simple que solo crea un UserDetails con el username del token
        // No necesita consultar BD porque el usuario ya fue autenticado en apiUsuarios
        return User.builder()
                .username(username)
                .password("") // No necesitamos password aquí
                .authorities("USER") // Rol por defecto
                .build();
    }
}
