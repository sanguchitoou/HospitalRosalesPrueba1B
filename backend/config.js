//Importamos la librería DOTENV
import dotenv from "dotenv";

//Creamos la configuración
dotenv.config();

export const config = {
  db: {
    URI: process.env.DB_URI,
  },
  JWT: {
    SECRET: process.env.JWT_SECRET,
  },
  EMAIL: {
    USER: process.env.EMAIL_USER,
    PASSWORD: process.env.EMAIL_PASS,
  },
  CLOUDINARY: {
    NAME: process.env.CLOUDINARY_CLOUD_NAME,
    API_KEY: process.env.CLOUDINARY_API_KEY,
    API_SECRET: process.env.CLOUDINARY_API_SECRET,
  },
};
