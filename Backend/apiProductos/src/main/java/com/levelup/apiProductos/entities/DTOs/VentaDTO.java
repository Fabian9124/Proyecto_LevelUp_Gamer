package com.levelup.apiProductos.entities.DTOs;

import java.util.List;

import lombok.Data;

@Data
public class VentaDTO {
    private Long id;
    private String emailUsuario;
    private Long subtotalSinDescuento;
    private Integer descuentoPorcentaje;
    private Long montoDescuento;
    private Long total;
    private List<VentaItemDTO> items;
    private BoletaDTO boleta; 
}