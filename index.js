import express from 'express';
import dotenv from 'dotenv';
import router from './src/routers/index.router.js';
import errorHandler from './src/controllers/error/index.controler.js';

dotenv.config(); // agrega nuestras variables de entorno en process.env
const { HTTP_PORT } = process.env;

const api = express(); // construimos la aplicacion

api.use(express.json());
api.use(router);

api.use(errorHandler);



api.listen(HTTP_PORT, () => {
  console.log(`Server running on http://localhost:${HTTP_PORT}`);
});