package com.dwi.intranetdistribucion.web;

import com.dwi.intranetdistribucion.dto.response.CatalogoResponse.ExistenciaView;
import com.dwi.intranetdistribucion.service.InventarioService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

/** Alimenta la tabla JSF del informe imprimible con el inventario vigente. */
@Component("stockBean")
@RequestScope
@RequiredArgsConstructor
public class StockBean {
    private final InventarioService inventario;
    private List<ExistenciaView> filas;

    @PreAuthorize("hasAuthority('INVENTARIO_VER')")
    public List<ExistenciaView> getFilas() {
        if (filas == null) filas = inventario.consultar(null, null, false);
        return filas;
    }
}
