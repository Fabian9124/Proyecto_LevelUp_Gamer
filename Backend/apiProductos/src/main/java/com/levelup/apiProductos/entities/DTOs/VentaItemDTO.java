package com.levelup.apiProductos.entities.DTOs;

import lombok.Data;

@Data
public class VentaItemDTO {
    private Long id;
    private Long productoId;
    private String nombreProducto;
    private Long precioUnitario;
    private int cantidad;
    private Long subtotal;
}