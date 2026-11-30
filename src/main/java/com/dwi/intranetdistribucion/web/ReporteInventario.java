package com.dwi.intranetdistribucion.web;

import com.dwi.intranetdistribucion.dto.response.CatalogoResponse.ExistenciaView;
import com.google.common.collect.ImmutableList;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;
import org.apache.commons.lang3.StringUtils;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

/** Construye un libro de saldos. Conserva las cantidades como números y los nombres como texto. */
public final class ReporteInventario {
    private static final List<String> TITULOS = ImmutableList.of("Código", "Producto", "Almacén", "Saldo", "Mínimo", "Estado");
    private ReporteInventario() {}

    public static byte[] xlsx(List<ExistenciaView> saldos) throws IOException {
        try (var libro = new XSSFWorkbook(); var bytes = new ByteArrayOutputStream()) {
            var hoja = libro.createSheet("Existencias");
            var encabezado = hoja.createRow(0);
            var estilo = libro.createCellStyle();
            var fuente = libro.createFont();
            fuente.setBold(true);
            estilo.setFont(fuente);
            for (int col = 0; col < TITULOS.size(); col++) {
                Cell cell = encabezado.createCell(col);
                cell.setCellValue(TITULOS.get(col));
                cell.setCellStyle(estilo);
            }
            for (ExistenciaView saldo : saldos) {
                var fila = hoja.createRow(hoja.getLastRowNum() + 1);
                fila.createCell(0).setCellValue(saldo.codigo());
                fila.createCell(1).setCellValue(StringUtils.strip(saldo.producto()));
                fila.createCell(2).setCellValue(saldo.almacen());
                fila.createCell(3).setCellValue(saldo.cantidad());
                fila.createCell(4).setCellValue(saldo.stockMinimo());
                fila.createCell(5).setCellValue(saldo.critico() ? "Reponer" : "Disponible");
            }
            hoja.createFreezePane(0, 1);
            int[] anchos = {20, 40, 34, 12, 12, 16};
            for (int i = 0; i < anchos.length; i++) hoja.setColumnWidth(i, anchos[i] * 256);
            libro.write(bytes);
            return bytes.toByteArray();
        }
    }
}
