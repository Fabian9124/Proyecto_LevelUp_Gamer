package com.levelup.apiProductos.entities.DTOs;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class VentaCrearDTO {
    
    @NotEmpty(message = "El carrito no puede estar vacío")
    @Valid
    private List<ItemDTO> items;

    @Data
    public static class ItemDTO {
        
        @NotNull(message = "El ID del producto es obligatorio")
        private Long productoId;
        
        @Min(value = 1, message = "La cantidad mínima es 1")
        private int cantidad;
    }
}
