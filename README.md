# Alumna:
Mendieta, Julieta

# Materia:
Aplicaciones Híbridas

# Docente:
Cruz, Jonathan Emanuel

# Comisión:
DWN4AV

## SISTEMA DE GESTIÓN DE TURNOS- SHOWROOM

Es una aplicación para gestionar turnos, clientes, empleados, locaciones y servicios de un showroom con autenticación JWT y control de acceso basado en roles (client, employee, admin).

# Estructura del proyecto

├── backend/          # API REST con Node.js, Express y MongoDB (Mongoose)
└── frontend/         # Cliente SPA con React y Vite

# Requisitos previos

Node.js (versión 18 o superior recomendada)
MongoDB (instancia local en ejecución o clúster en MongoDB Atlas)

# Instalación

1. Clonar el repositorio

git clone <URL_DEL_REPOSITORIO>
cd <CARPETA_DEL_PROYECTO>

2. Instalar dependencias del backend

cd backend
npm install

3. Instalar dependencias del frontend

cd frontend
npm install

# Configuración de variables de entorno.

Archivo .env con las siguientes variables en backend:
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/showroom
SECRET_KEY=tu_clave_secreta_jwt_segura

Archivo .env dentro del frontend con la URL base del backend:
VITE_API_URL=http://127.0.0.1:3000

# Ejecución

1. Iniciar el backend:
cd backend
npm run dev

2. Iniciar el frontend:
cd frontend
npm run dev

# Roles y permisos principales
-client: Registro público. Rol por defecto. Inicio de sesión. Creación y consulta de sus propios turnos. Consulta de lista de servicios y locaciones. Edición de sus propios datos.

-employee: Creación desde admin. Consulta de turnos asignados a su usuario. Consulta de lista de servicios y locaciones.

-admin: Acceso al panel de administración. Gestión de usuarios, empleados, locaciones y servicios y creación/eliminación/edición de turnos.