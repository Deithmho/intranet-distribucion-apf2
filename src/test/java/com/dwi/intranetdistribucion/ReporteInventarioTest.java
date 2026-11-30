package com.dwi.intranetdistribucion;

import com.dwi.intranetdistribucion.dto.response.CatalogoResponse.ExistenciaView;
import com.dwi.intranetdistribucion.web.ReporteInventario;
import java.io.ByteArrayInputStream;
import java.util.List;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ReporteInventarioTest {
    @Test void conservaTextoYTiposNumericos() throws Exception {
        var fila = new ExistenciaView(1L, 1L, "P-1", "Botella", 2L, "Ate", 3, 4, true);
        try (var libro = new XSSFWorkbook(new ByteArrayInputStream(ReporteInventario.xlsx(List.of(fila))))) {
            var row = libro.getSheet("Existencias").getRow(1);
            assertEquals("P-1", row.getCell(0).getStringCellValue());
            assertEquals(3, row.getCell(3).getNumericCellValue());
            assertEquals("Reponer", row.getCell(5).getStringCellValue());
        }
    }

    @Test void conservaEncabezadoSinFilas() throws Exception {
        try (var libro = new XSSFWorkbook(new ByteArrayInputStream(ReporteInventario.xlsx(List.of())))) {
            assertEquals(0, libro.getSheetAt(0).getLastRowNum());
        }
    }
}
