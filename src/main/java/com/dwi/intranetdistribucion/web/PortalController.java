package com.dwi.intranetdistribucion.web;

import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
public class PortalController {
    @GetMapping("/")
    public String inicio() { return "redirect:/portal.xhtml"; }

    @GetMapping("/ayuda")
    public String ayuda() { return "forward:/WEB-INF/jsp/ayuda.jsp"; }

    @GetMapping("/api/v1/sesion")
    @ResponseBody
    public Map<String, Object> perfil(Authentication auth) {
        return Map.of("correo", auth.getName(), "permisos",
            auth.getAuthorities().stream().map(GrantedAuthority::getAuthority).sorted().toList());
    }
}
