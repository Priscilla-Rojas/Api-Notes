# 📒 Api-Notes

API REST desarrollada con Node.js y Express para la gestión de notas. Permite realizar operaciones CRUD completas y está estructurada siguiendo buenas prácticas de arquitectura backend.

---

## 🚀 Tecnologías utilizadas

- Node.js  
- Express  
- MySQL  
- dotenv  
- bcrypt  
- jsonwebtoken (JWT)  
- Joi

---

## 📂 Estructura del proyecto
```
src/
├── controllers/    # Manejan req y res
├── services/       # Lógica de negocio y acceso a datos
├── schemas/        # Validaciones con Joi
├── middlewares/    # Manejo de errores y validaciones
└── chelpers/       # Funciones reutilizables 
└── routers/        # Definición de endpoints 
└── db/             # Configuración de base de datos 
```
## 📌 La aplicación sigue una arquitectura en capas:

**Routes → Middleware → Controllers → Services → Database**

### Esto permite:
- Separar responsabilidades  
- Mejorar la mantenibilidad  
- Facilitar la escalabilidad  

---

## 🔐 Autenticación

La API implementa autenticación basada en JWT.

- El usuario inicia sesión con sus credenciales  
- Se genera un token utilizando `jsonwebtoken`  
- El token debe enviarse en los headers para acceder a rutas protegidas  
- Un middleware (`auth.middleware.js`) se encarga de validar el token  

---

## ✅ Validación de datos

Se utiliza Joi para validar los datos de entrada.

- Los schemas están definidos en la carpeta `schemas/`  
- Se utiliza un helper reutilizable para validar requests  
- La validación se ejecuta antes de llegar a los controladores  

Esto asegura que los datos sean correctos y evita errores en la lógica de negocio.

---

## ⚙️ Instalación y ejecución

#### 1. Clonar el repositorio:

```bash
git clone https://github.com/Priscilla-Rojas/Api-Notes.git
cd Api-Notes
```
#### 2.Instalar dependencias:
```bash
npm install
```
#### 3.Crear archivo .env en la raíz:
```bash
HTTP_PORT= puerto
SECRET_KEY= elegi tu clave secreta
EXPIRE_TOKEN=2h

MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASS=tu_password
MYSQL_DB=notas
```
#### 4.Ejecutar el servidor:
```bash
npm run dev
```
## 📌 Endpoints

### 👤 Usuarios
| Método	| Endpoint	    | Descripción            | 
|---------|---------------|------------------------| 
| POST	  | /user/create  | Crear usuario          | 
| POST	  | /user/login   | Iniciar sesión         | 

### 📝 Notas
| Método	| Endpoint	 | Descripción            | 
|---------|------------|------------------------| 
| GET	    | /notes/list	   | Obtener todas las notas| 
| GET	    | /notes/:noteId | Obtener una nota por ID| 
| POST	  | /notes/create	 | Crear una nueva nota   | 
| PUT	    | /api/notes/:id | Actualizar una nota    | 
<!-- | DELETE	| /notes/:id | Eliminar una nota      |  -->

### 📌 Las rutas de notas están protegidas con autenticación JWT.

## 🧠 Conceptos aplicados

* Arquitectura en capas

* Autenticación con JWT

* Hash de contraseñas con bcrypt

* Validación de datos con Joi

* Manejo de rutas con Express

* Middleware para lógica transversal

* Separación de responsabilidades

* Conexión a base de datos MySQL

* Consultas parametrizadas (prevención de SQL Injection)

* Manejo de errores

* Uso de variables de entorno con dotenv

## 🔒 Mejoras futuras

* Roles y permisos

* Documentación con Swagger

* Paginación y filtros

* Tests

## 👩‍💻 Autor

Priscilla Rojas