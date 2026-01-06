package com.levelup.apiProductos.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

public class SwaggerConfig {
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info().title("API Productos")
                .version("1.0")
                .description("API para la gestión de productos"));

    }
}   
