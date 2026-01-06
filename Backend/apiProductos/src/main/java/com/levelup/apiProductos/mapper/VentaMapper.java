package com.levelup.apiProductos.mapper;

import java.util.stream.Collectors;

import com.levelup.apiProductos.entities.Boleta;
import com.levelup.apiProductos.entities.Venta;
import com.levelup.apiProductos.entities.VentaItem;
import com.levelup.apiProductos.entities.DTOs.BoletaDTO;
import com.levelup.apiProductos.entities.DTOs.VentaDTO;
import com.levelup.apiProductos.entities.DTOs.VentaItemDTO;

public class VentaMapper {
     public static BoletaDTO toBoletaDTO(Boleta b) {
        if (b == null) return null;

        BoletaDTO dto = new BoletaDTO();
        dto.setId(b.getId());
        dto.setNumero(b.getNumero());
        dto.setFecha(b.getFecha());
        dto.setMontoTotal(b.getMontoTotal());
        return dto;
    }

    public static VentaItemDTO toItemDTO(VentaItem item) {
        VentaItemDTO dto = new VentaItemDTO();
        dto.setId(item.getId());
        
        // Si la relación producto está cargada, usarla; sino usar campos redundantes
        if (item.getProducto() != null) {
            dto.setProductoId(item.getProducto().getId());
            dto.setNombreProducto(item.getProducto().getNombre());
        } else {
            dto.setProductoId(item.getProductoId());
            dto.setNombreProducto(item.getNombre());
        }
        
        dto.setPrecioUnitario(item.getPrecio());
        dto.setCantidad(item.getCantidad());
        dto.setSubtotal(item.getPrecio() * item.getCantidad());
        return dto;
    }

    public static VentaDTO toVentaDTO(Venta venta) {
        VentaDTO dto = new VentaDTO();
        dto.setId(venta.getId());
        dto.setEmailUsuario(venta.getEmailUsuario());
        dto.setTotal(venta.getTotal());
        dto.setSubtotalSinDescuento(venta.getSubtotalSinDescuento());
        dto.setDescuentoPorcentaje(venta.getDescuentoPorcentaje());
        dto.setMontoDescuento(venta.getMontoDescuento());
        dto.setItems(
            venta.getItems().stream()
                .map(VentaMapper::toItemDTO)
                .collect(Collectors.toList())
        );
        dto.setBoleta(toBoletaDTO(venta.getBoleta()));
        return dto;
    }
}
