package com.levelup.apiProductos.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.levelup.apiProductos.entities.Boleta;
import com.levelup.apiProductos.entities.Producto;
import com.levelup.apiProductos.entities.Venta;
import com.levelup.apiProductos.entities.VentaItem;
import com.levelup.apiProductos.entities.DTOs.VentaCrearDTO;
import com.levelup.apiProductos.entities.DTOs.VentaDTO;
import com.levelup.apiProductos.mapper.VentaMapper;
import com.levelup.apiProductos.repositories.ProductoRepository;
import com.levelup.apiProductos.repositories.VentaRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class VentaServiceImpl implements VentaService {

    private final VentaRepository ventaRepo;
    private final ProductoRepository productoRepo;

    @Override
    @Transactional
    public VentaDTO crearVenta(String emailUsuario, VentaCrearDTO dto) {
        
        // Validar que el carrito no esté vacío
        if (dto.getItems() == null || dto.getItems().isEmpty()) {
            throw new RuntimeException("El carrito está vacío");
        }

        Venta venta = new Venta();
        venta.setEmailUsuario(emailUsuario);
        venta.setFecha(LocalDateTime.now());

        long total = 0;
        List<VentaItem> items = new ArrayList<>();

        // Procesar cada item del carrito
        for (VentaCrearDTO.ItemDTO itemDTO : dto.getItems()) {
            
            // 1. Buscar el producto en la base de datos
            Producto producto = productoRepo.findById(itemDTO.getProductoId())
                .orElseThrow(() -> new RuntimeException(
                    "Producto no encontrado con ID: " + itemDTO.getProductoId()));

            // 2. Validar que el producto esté activo
            if (!producto.getEstado()) {
                throw new RuntimeException(
                    "El producto '" + producto.getNombre() + "' no está disponible");
            }

            // 3. Validar que haya stock suficiente
            if (producto.getStock() < itemDTO.getCantidad()) {
                throw new RuntimeException(
                    "Stock insuficiente para '" + producto.getNombre() + 
                    "'. Disponible: " + producto.getStock() + ", Solicitado: " + itemDTO.getCantidad());
            }

            // 4. Descontar el stock del producto
            producto.setStock(producto.getStock() - itemDTO.getCantidad());
            productoRepo.save(producto);

            // 5. Crear el item de venta con el precio ACTUAL del producto
            VentaItem item = new VentaItem();
            item.setProductoId(producto.getId());
            item.setNombre(producto.getNombre());
            item.setPrecio(producto.getPrecio()); // Precio al momento de la venta
            item.setCantidad(itemDTO.getCantidad());
            item.setVenta(venta);
            items.add(item);

            // 6. Calcular el subtotal
            total += producto.getPrecio() * itemDTO.getCantidad();
        }

        venta.setItems(items);
        
        // Aplicar descuento del 20% a usuarios con correo @duocuc.cl
        long subtotalSinDescuento = total;
        int descuentoPorcentaje = 0;
        long montoDescuento = 0;
        
        if (emailUsuario != null && emailUsuario.toLowerCase().endsWith("@duocuc.cl")) {
            descuentoPorcentaje = 20;
            montoDescuento = (long) (total * 0.20);
            total = total - montoDescuento; // Aplicar descuento del 20%
        }
        
        venta.setTotal(total);
        venta.setSubtotalSinDescuento(subtotalSinDescuento);
        venta.setDescuentoPorcentaje(descuentoPorcentaje > 0 ? descuentoPorcentaje : null);
        venta.setMontoDescuento(montoDescuento > 0 ? montoDescuento : null);

        // Generar la boleta automáticamente
        Boleta boleta = new Boleta();
        boleta.setFecha(LocalDateTime.now());
        boleta.setNumero("BOL-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        boleta.setMontoTotal(total);
        boleta.setVenta(venta);

        venta.setBoleta(boleta);

        // Guardar la venta (cascade guardará items y boleta)
        Venta ventaGuardada = ventaRepo.save(venta);
        
        // Convertir a DTO (ahora los campos de descuento están en la entidad)
        return VentaMapper.toVentaDTO(ventaGuardada);
    }

    @Override
    @Transactional(readOnly = true)
    public VentaDTO obtenerVenta(Long id) {
        Venta venta = ventaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Venta no encontrada con ID: " + id));
        return VentaMapper.toVentaDTO(venta);
    }

    @Override
    @Transactional(readOnly = true)
    public List<VentaDTO> obtenerMisVentas(String email) {
        return ventaRepo.findByEmailUsuario(email)
                .stream()
                .map(VentaMapper::toVentaDTO)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<VentaDTO> obtenerTodasVentas() {
        List<Venta> ventas = (List<Venta>) ventaRepo.findAll();
        return ventas.stream()
                .map(VentaMapper::toVentaDTO)
                .toList();
    }
}
    