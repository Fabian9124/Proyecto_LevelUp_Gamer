package com.levelup.apiUsuarios.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "usuarios")
@NoArgsConstructor
@AllArgsConstructor
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Campos obligatorios solo para cliente
    @NotBlank(groups = Cliente.class)
    private String nombre;

    @NotBlank(groups = Cliente.class)
    private String apellido;

    @NotBlank(groups = Cliente.class)
    private String rut;

    @Email
    @NotBlank
    @Column(nullable = false, unique = true)
    private String correoUsuario;

    @NotBlank(groups = Cliente.class)
    private String telefono;

    @NotNull(groups = Cliente.class)
    private LocalDate fechaNacimiento;

    @NotBlank
    @Column(nullable = false)
    private String contrasena;

    @NotBlank(groups = Cliente.class)
    private String direccion;

    @NotBlank(groups = Cliente.class)
    private String region;

    @NotBlank(groups = Cliente.class)
    private String comuna;

    @AssertTrue(groups = Cliente.class)
    private boolean aceptaTerminos;

    private boolean activo = true;

    // Rol por defecto: CLIENTE
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Rol rol = Rol.CLIENTE;

    // Grupos de validación
    public interface Cliente {}
    public interface Admin {}
}