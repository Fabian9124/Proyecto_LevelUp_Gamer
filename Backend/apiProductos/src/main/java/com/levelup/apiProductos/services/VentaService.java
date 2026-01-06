package com.levelup.apiProductos.services;

import java.util.List;

import com.levelup.apiProductos.entities.DTOs.VentaCrearDTO;
import com.levelup.apiProductos.entities.DTOs.VentaDTO;

public interface VentaService {
    VentaDTO crearVenta(String emailUsuario, VentaCrearDTO dto);
    VentaDTO obtenerVenta(Long id);
    List<VentaDTO> obtenerMisVentas(String email);
    List<VentaDTO> obtenerTodasVentas();
}
