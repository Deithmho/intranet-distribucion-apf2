package com.dwi.intranetdistribucion.web;

import com.dwi.intranetdistribucion.service.InventarioService;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@Slf4j
public class ReporteController {
    private final InventarioService inventario;

    /** Exporta las existencias vigentes bajo el mismo permiso que la consulta en pantalla. */
    @GetMapping("/api/v1/reportes/existencias.xlsx")
    @PreAuthorize("hasAuthority('INVENTARIO_VER')")
    public ResponseEntity<byte[]> existencias() throws IOException {
        var saldos = inventario.consultar(null, null, false);
        var bytes = ReporteInventario.xlsx(saldos);
        log.info("Informe de inventario generado con {} saldos", saldos.size());
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=Existencias.xlsx")
            .cacheControl(CacheControl.noStore()).body(bytes);
    }
}
