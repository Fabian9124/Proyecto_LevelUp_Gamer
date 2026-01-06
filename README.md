## Level-Up\_Gamer\_FSII\_Entrega2

Proyecto de FullStack II, Que contiene el Frontend en React + Backend en SpringBoot



\## 1) Descripción del proyecto



Level-Up Gamer es una aplicación FullStack creada como entrega del curso Full Stack II. Implementa un panel administrativo y una tienda de productos. La aplicación está dividida en:

\- Frontend: interfaz de usuario en React (Vite) con tienda, registro, login y panel de administración.

\- Backend: tres microservicios Spring Boot encargados de usuarios, productos y mensajes de contacto.



El objetivo es gestionar productos, usuarios y mensajes desde un panel administrativo y ofrecer una experiencia de compra básica para los clientes.





\## 2) Tecnologías utilizadas





\*\*Frontend\*\*

\- React 19

\- Vite (dev server / build)

\- React Router DOM

\- Bootstrap 5

\- ESLint



\*\*Backend (microservicios)\*\*

\- Java 21

\- Spring Boot

\- Spring Web (REST)

\- Spring Data JPA

\- Spring Validation

\- Spring Actuator

\- SpringDoc OpenAPI (Swagger UI)

\- MySQL (conector JDBC)

\- Lombok (anotaciones)

\- Maven (build)





\## 3) Instrucciones de instalación



\*\*Requisitos\*\*

-- Visual Studio Code (Extensiones necesarias: Spring Boot Extension Pack (VMware) y Extension Pack for Java (Microsoft)

\- Node.js y npm

\- Java 21 (JDK)

\- Maven

\- MySQL Workbench

\- Xampp

Instrucciones para instalar y ejecutar el proyecto en Windows:



Paso 1 Clonar El repositorio y abrirlo en VS Code

En el escritorio, hacer clic derecho y seleccionar “abrir en terminal”

En la terminal ejecutar el siguiente comando:

git clone https://github.com/Fabian9124/Proyecto_LevelUp_Gamer.git

Una vez descargado el proyecto entrar en él con el comando: 

cd Level-Up\_Gamer\_FSII\_Entrega2

Dentro del proyecto ejecutar el comando: 

code .



Paso 2 Abrir la aplicación XAMPP y después poblar la base de datos con la aplicación  MySQL Workbench

Abrir el programa XAMPP y arrancar Apache y MySQL haciendo clic en los botones de "Start".

Abre MySQL Workbench e inicia una nueva conexión (si es que no la tienes creada) en el botón + al lado de "MySQL Connections".

Asígnale un nombre a la conexión y fíjate que el HostName sea: 127.0.0.1 con el puerto: 3306 haz clic en Test Connection y si sale el mensaje de "Successfully made the MySQL connection" darle a “Ok” en la parte inferior.

&nbsp;	- Entrar a la conexión creada y abre el archivo que se encuentra en el proyecto clonado llamado Script\_bd\_levelUp.sql

&nbsp;	- Una vez abierto el archivo selecciona todo el contenido con “Ctrl+A” y ejecutalo con el icono con forma de “Rayo”.



Paso 3 Ejecutar el Backend

Desde Visual Studio Code en el panel izquierdo ir a Spring Boot Dashboard (nota: Si no aparece el icono, hay que posicionarse en un archivo con extensión .java de la carpeta backend para que se active) y luego darle "play" a las 3 apps que aparecen: apiContacto, apiProductos, apiUsuarios o Darle ok a las tres apps en la barra de búsqueda superior de VsCode si lo solicita el programa.



Paso 4 Ejecutar el Frontend

Localiza en el escritorio la carpeta del proyecto clonado con el nombre LeveUp\_Gamer\_FSII\_Entrega2

Entra a la carpeta Frontend, luego a la carpeta level\_up\_frontend en ella escribir en la barra de navegación superior “cmd” y apretar “Enter”.

En la terminal ejecuta los siguientes comandos: 

&nbsp;	npm install  (para instalar el paquete de node\_modules)

&nbsp;	npm install bootstrap (para instalar Bootstrap directamente en el proyecto)

&nbsp;	npm run dev (para ejecutar el proyecto react

Finalmente, si todo sale bien, tiene que salir la dirección local del proyecto con el nombre de http://localhost:5173/ luego haz Ctrl+clic sobre la url y podrás visualizar el proyecto desplegado en el navegador web.





\## 4) Documentación con Swagger



Con las apis en ejecución, se puede entrar a la documentación realizada con Swagger a través de las siguientes URL:



http://localhost:8081/swagger-ui.html

http://localhost:8082/swagger-ui.html

http://localhost:8083/swagger-ui.html







\## Endpoints principales (resumen rápido)



\*\*API Usuarios (http://localhost:8081)\*\*

\- GET  /api/usuarios/ — listar usuarios

\- GET  /api/usuarios/{id} — obtener usuario

\- POST /api/usuarios/cliente — registrar cliente

\- POST /api/usuarios/admin — registrar admin

\- PATCH /api/usuarios/{id}/cambiar-estado — activar/desactivar usuario

\- GET  /api/usuarios/clientes/count — contar clientes



\*\*API Productos (http://localhost:8082)\*\*

\- GET  /api/productos — listar

\- GET  /api/productos/producto/{id} — obtener

\- POST /api/productos — crear producto (multipart: producto + imagen)

\- PATCH /api/productos/producto/{id} — cambiar estado

\- PUT  /api/productos/{id} — actualizar

\- GET  /api/productos/activos — listar activos

\- GET  /api/productos/contar — contar productos

\- Imágenes servidas en: `http://localhost:8082/imagenes/{filename}` (guardadas en `src/main/resources/static/imagenes/`)



\*\*API Contacto (http://localhost:8083)\*\*

\- POST /api/contactos — crear mensaje

\- GET  /api/contactos — listar mensajes

\- GET  /api/contactos/{id} — obtener mensaje por id

\- DELETE /api/contactos/{id} — eliminar

\- GET  /api/contactos/count — contar mensajes

 









