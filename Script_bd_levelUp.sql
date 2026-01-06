-- ===========================================
-- CREACIÓN DE BASES DE DATOS
-- ===========================================
CREATE DATABASE IF NOT EXISTS level_up_bd_usuarios CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
CREATE DATABASE IF NOT EXISTS level_up_bd_productos CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
CREATE DATABASE IF NOT EXISTS level_up_bd_contacto CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

-- ===========================================
-- BASE DE DATOS: level_up_bd_productos
-- ===========================================
USE level_up_bd_productos;

-- CATEGORIAS
CREATE TABLE `categoria` (
  `id` bigint(20) NOT NULL,
  `nombre` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO `categoria` (`id`, `nombre`) VALUES
(1, 'Juegos de Mesa'),
(2, 'Accesorios'),
(3, 'Consolas'),
(4, 'Computadores Gamers'),
(5, 'Sillas Gamers'),
(6, 'Mouse'),
(7, 'Mousepad'),
(8, 'Poleras Personalizadas');

ALTER TABLE `categoria`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `categoria`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

-- PRODUCTOS
CREATE TABLE `productos` (
  `id` bigint(20) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `estado` bit(1) DEFAULT NULL,
  `fecha_creacion` date NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `precio` bigint(20) DEFAULT NULL,
  `stock` bigint(20) DEFAULT NULL,
  `categoria_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO `productos` (`id`, `descripcion`, `estado`, `fecha_creacion`, `imagen`, `nombre`, `precio`, `stock`, `categoria_id`) VALUES
(1, 'Un clásico juego de estrategia donde los jugadores compiten por colonizar y expandirse en la isla de Catan. Ideal para 3-4 jugadores y perfecto para noches de juego en familia o con amigos.', b'1', '2025-10-20', '1760933870610_catan.webp', 'Catan', 29990, 5, 1),
(2, 'Un juego de colocación de fichas donde los jugadores construyen el paisaje alrededor de la fortaleza medieval de Carcassonne. Ideal para 2-5 jugadores y fácil de aprender.', b'1', '2025-10-20', '1760933980195_carcassonne.jpg', 'Carcassonne', 24990, 2, 1),
(3, 'Ofrece una experiencia de juego cómoda con botones mapeables y una respuesta táctil mejorada. Compatible con consolas Xbox y PC.', b'1', '2025-10-20', '1760934025647_controlador_xbox_series.jpg', 'Controlador Inalámbrico Xbox Series X', 59990, 10, 2),
(4, 'La consola de última generación de Sony, que ofrece gráficos impresionantes y tiempos de carga ultrarrápidos para una experiencia de juego inmersiva.', b'1', '2025-10-20', '1760934062742_PlayStation_5.webp', 'PlayStation 5', 549990, 8, 3),
(5, 'La consola de última generación de Microsoft, que ofrece rendimiento de próxima generación y tiempos de carga rápidos en un formato compacto y sin disco.', b'1', '2025-10-20', '1760934224555_xbox_series_s.jpg', 'Xbox Series S', 349990, 5, 3),
(6, 'Un potente equipo diseñado para los gamers más exigentes, equipado con los últimos componentes para ofrecer un rendimiento excepcional en cualquier juego.', b'1', '2025-10-20', '1760934293480_PC_Gamer_ASUS_ROG_Strix.webp', 'PC Gamer ASUS ROG Strix', 1299990, 3, 4),
(7, 'Diseñada para el máximo confort, esta silla ofrece un soporte ergonómico y personalización ajustable para sesiones de juego prolongadas.', b'1', '2025-10-20', '1760934321766_Silla_Gamer_Secretlab_Titan.jpg', 'Silla Gamer Secretlab Titan', 349990, 12, 5),
(8, 'Con sensor de alta precisión y botones personalizables, este mouse es ideal para gamers que buscan un control preciso y personalización.', b'1', '2025-10-20', '1760934381966_Mouse_Gamer_Logitech_G502_HERO.jpg', 'Mouse Gamer Logitech G502 HERO', 49990, 6, 6),
(9, 'Un mouse inalámbrico ultraligero diseñado para el gaming competitivo, con un sensor de alta precisión y una batería de larga duración.', b'1', '2025-10-20', '1760934411588_mouse_viper_ultimate.jpg', 'Mouse Razer Viper Ultimate', 99990, 8, 6),
(10, 'Ofrece un área de juego amplia con iluminación RGB personalizable, asegurando una superficie suave y uniforme para el movimiento del mouse.', b'1', '2025-10-20', '1760934442871_Mousepad_Razer_Goliathus_Extended_Chroma.avif', 'Mousepad Razer Goliathus Extended Chroma', 29990, 15, 7),
(11, 'Una camiseta cómoda y estilizada, con la posibilidad de personalizarla con tu gamer tag o diseño favorito.', b'1', '2025-10-20', '1760934475462_Polera_Gamer_Personalizada_\'Level-Up\'.jpg', 'Polera Gamer Personalizada \'Level-Up\'', 14990, 1, 8),
(12, 'Proporcionan un sonido envolvente de calidad con un micrófono desmontable y almohadillas de espuma viscoelástica para mayor comodidad durante largas sesiones de juego.', b'1', '2025-10-21', '1761029213073_Auriculares_HyperX_Cloud II.webp', 'Auriculares Gamer HyperX Cloud II', 79990, 1, 2);

ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKpg3xiei77fmdbpx20n8i9txs6` (`categoria_id`);

ALTER TABLE `productos`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

ALTER TABLE `productos`
  ADD CONSTRAINT `FKpg3xiei77fmdbpx20n8i9txs6` FOREIGN KEY (`categoria_id`) REFERENCES `categoria` (`id`);

-- VENTAS
CREATE TABLE `venta` (
  `id` bigint(20) NOT NULL,
  `email_usuario` varchar(255) NOT NULL,
  `fecha` datetime NOT NULL,
  `total` bigint(20) NOT NULL,
  `subtotal_sin_descuento` bigint(20) DEFAULT NULL,
  `descuento_porcentaje` int(11) DEFAULT NULL,
  `monto_descuento` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

ALTER TABLE `venta`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `venta`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

-- VENTA ITEMS
CREATE TABLE `venta_item` (
  `id` bigint(20) NOT NULL,
  `producto_id` bigint(20) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `precio` bigint(20) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `venta_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

ALTER TABLE `venta_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK_venta_item_producto` (`producto_id`),
  ADD KEY `FK_venta_item_venta` (`venta_id`);

ALTER TABLE `venta_item`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

ALTER TABLE `venta_item`
  ADD CONSTRAINT `FK_venta_item_producto` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`),
  ADD CONSTRAINT `FK_venta_item_venta` FOREIGN KEY (`venta_id`) REFERENCES `venta` (`id`) ON DELETE CASCADE;

-- BOLETAS
CREATE TABLE `boleta` (
  `id` bigint(20) NOT NULL,
  `numero` varchar(255) NOT NULL,
  `fecha` datetime NOT NULL,
  `monto_total` bigint(20) NOT NULL,
  `venta_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

ALTER TABLE `boleta`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_numero_boleta` (`numero`),
  ADD KEY `FK_boleta_venta` (`venta_id`);

ALTER TABLE `boleta`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

ALTER TABLE `boleta`
  ADD CONSTRAINT `FK_boleta_venta` FOREIGN KEY (`venta_id`) REFERENCES `venta` (`id`) ON DELETE CASCADE;

-- ===========================================
-- BASE DE DATOS: level_up_bd_contacto
-- ===========================================
USE level_up_bd_contacto;

CREATE TABLE `contactos` (
  `id` bigint(20) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `mensaje` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO `contactos` (`id`, `email`, `mensaje`, `nombre`, `telefono`) VALUES
(1, 'seba@gamil.com', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut.', 'Sebastian', '974471748'),
(2, 'seba@gmail.com', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut.', 'Sebastian', '987654321');

ALTER TABLE `contactos`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `contactos`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

-- ===========================================
-- BASE DE DATOS: level_up_bd_usuarios
-- ===========================================
USE level_up_bd_usuarios;

DROP TABLE IF EXISTS `usuarios`;

CREATE TABLE `usuarios` (
  `id` bigint(20) NOT NULL,
  `acepta_terminos` bit(1) NOT NULL,
  `activo` bit(1) NOT NULL,
  `apellido` varchar(255) DEFAULT NULL,
  `comuna` varchar(255) DEFAULT NULL,
  `contrasena` varchar(255) NOT NULL,
  `correo_usuario` varchar(255) NOT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `region` varchar(255) DEFAULT NULL,
  `rol` enum('ADMIN','CLIENTE') NOT NULL,
  `rut` varchar(255) DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO `usuarios`
(`id`, `acepta_terminos`, `activo`, `apellido`, `comuna`, `contrasena`, `correo_usuario`,
 `direccion`, `fecha_nacimiento`, `nombre`, `region`, `rol`, `rut`, `telefono`)
VALUES

-- ADMIN pass: Admin123!
(1, b'0', b'1', NULL, NULL,'$2a$10$tYkkO81tAQPR4WbhbGyvMeZc1OpsYQiRe8Wkgj1QHfC0yR21Q4N/K',
 'admin@levelup.cl', NULL, NULL, NULL, NULL, 'ADMIN', NULL, NULL),

-- CLIENTE 1 pass: Pass123!
(2, b'1', b'1', 'Morales', 'Maipú','$2a$10$7pYp3sbYmMbcc/uhDIWlJOHfb5LA1LJSQ.1fZiL8WS2ZXPH5MZ0zS',
 'cliente1@gmail.com', 'Calle Falsa 123', '1991-10-15', 'Fabián', 'Metropolitana',
 'CLIENTE', '12345678-9', '912345675'),

-- CLIENTE 2: pass: Pass123!
(3, b'1', b'1', 'Fernandez', 'Santiago','$2a$10$nfQ8sXm/PkfDpUD/p.XGIepzWW13NL91wUHKZU/IXCfbIKDuPCqJC',
 'cliente2@gmail.com', 'Avenida Siempre Viva 742', '1965-05-20', 'Fernanda','Metropolitana', 'CLIENTE', '98765432-1', '923456789'),

-- CLIENTE 3 pass: Pass123!
(4, b'1', b'1', 'Pérez', 'Viña del Mar','$2a$10$PDaUvVvppZez2q40RGd7Ku5iQvyVpZwu0vqYAtLPxNtRuDGx2hkPe',
 'cliente3@gmail.com', 'Calle Larga 456', '1988-08-30', 'Juan','Valparaíso', 'CLIENTE', '11223344-5', '934567890'),

-- CLIENTE 4 pass: Pass123!
(5, b'1', b'1', 'González', 'Concepción','$2a$10$bYwvcKMmJhMlVe01AFICC.M3OlVbom9BJnEftyTYYmJ3n2G1IU1My',
 'cliente4@duocuc.cl', 'Calle Nueva 789', '1995-03-12', 'María','Bío Bío', 'CLIENTE', '22334455-6', '945678901');


ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK75lyt7ad0mhbwnrgjmi04cy6t` (`correo_usuario`);

ALTER TABLE `usuarios`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
