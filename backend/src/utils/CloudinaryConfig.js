//Importamos multer
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";
import { config } from "../../config.js";

//Definimos las variables de cloudinary
cloudinary.config({
  cloud_name: config.CLOUDINARY.NAME,
  api_key: config.CLOUDINARY.API_KEY,
  api_secret: config.CLOUDINARY.API_SECRET,
});

//Definimos el estado donde guardaremos las cosas
const storage = new CloudinaryStorage({
  //La variable cloudinary
  cloudinary,
  params: {
    folder: "HospitalRosales1B",
    allowed_formats: ["png", "jpeg", "jpg", "gif"],
  },
});

const upload = multer({ storage });

//Exportmos el UPLOAD
export default upload;
