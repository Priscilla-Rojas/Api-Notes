# 📒 Api-Notes

API REST desarrollada con Node.js y Express para la gestión de notas. Permite realizar operaciones CRUD completas y está estructurada siguiendo buenas prácticas de arquitectura backend.

---

## 🚀 Tecnologías utilizadas

- Node.js  
- Express  
- MySQL  
- dotenv  
- Nodemon  

---

## 📂 Estructura del proyecto
```
src/
├── controllers/     # Manejan req y res
├── routes/          # Endpoints REST
├── services/        # Lógica de negocio y acceso a datos
├── middlewares/     # Manejo de errores y validaciones
└── config           # Configuración
```
## 📌 La aplicación sigue una arquitectura en capas:

**Routes → Controllers → Services → Database**

### Esto permite:
- Separar responsabilidades  
- Mejorar la mantenibilidad  
- Facilitar la escalabilidad  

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
### 📝 Notas
| Método	| Endpoint	 | Descripción            | 
|---------|------------|------------------------| 
| GET	    | /notes	   | Obtener todas las notas| 
| GET	    | /notes/:id | Obtener una nota por ID| 
| POST	  | /notes	   | Crear una nueva nota   | 
| PUT	    | /notes/:id | Actualizar una nota    | 
| DELETE	| /notes/:id | Eliminar una nota      | 

## 🧠 Conceptos aplicados

* Arquitectura en capas

* Manejo de rutas con Express

* Conexión a base de datos MySQL

* Consultas parametrizadas (prevención de SQL Injection)

* Manejo de errores

* Uso de variables de entorno con dotenv

## 🔒 Mejoras futuras

* Documentación con Swagger

* Paginación y filtros

* Tests

## 👩‍💻 Autor

Priscilla Rojas