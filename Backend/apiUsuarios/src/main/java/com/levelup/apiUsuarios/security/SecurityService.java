package com.levelup.apiUsuarios.security;

import com.levelup.apiUsuarios.entities.Usuario;
import com.levelup.apiUsuarios.services.UsuarioService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service("securityService")
public class SecurityService {
    
    private final UsuarioService usuarioService;
    //Constructor
    public SecurityService(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }
    //Metodo para verificar que el usuario rol cliente si esta autenticado 
    //solo pueda ver o modificar su propia informacion por su id
    public boolean isSelf(Long id) {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null) return false;
            String username = auth.getName();
            if (username == null) return false;
            Usuario objetivo = usuarioService.obtenerPorId(id);
            if (objetivo == null) return false;
            return username.equals(objetivo.getCorreoUsuario());
        } catch (Exception e) {
            return false;
        }
    }
}
