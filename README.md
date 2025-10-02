# ms-incidents

## Descripción

Aplicación de NestJS para gestionar el reporte de incidencias.

## Levantar el proyecto el local
1. Instalar las dependencias
```bash
$ npm install
```
2. Copiar el archivo .env.example a .env y setear variables de entorno para conexion a DB.
3. Levantar contenedor de la DB de docker
```bash
$ docker-compose up -d
```
4. Iniciar la aplicacion
```bash
$ npm run start:dev
```