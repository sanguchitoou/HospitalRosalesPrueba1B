//Importamos el Schema de la colección que vamos a utilizar
import patientModel from "../models/PatientModel.js";

//Importamos las librerías necesarias para realizar un login exitoso
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { config } from "../../config.js";

//Creamos un array de métodos DENTRO de la carpeta controlador
const patientLoginController = {};

//Realizamos la función para la realización del login
patientLoginController.login = async (request, response) => {
  //Solicitamos los datos
  const { email, password } = request.body;

  //Validamos el formato del correo
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  //Comparamos
  if (!email || !emailRegex.test(email)) {
    return response.status(400).json({
      message: "Correo inválido",
    });
  }

  try {
    //Buscamos el correo electrónico en la base de datos
    const patientFound = await patientModel.findOne({ email });

    //Si no existe el correo en la base de datos
    if (!patientFound) {
      return response.status(400).json({
        message: "Email no encontrado",
      });
    }

    //Verificamos si el usuario no está bloqueado dentro de la aplicación
    if (patientFound.loginAttemps && patientFound.timeOut > Date.now()) {
      return response.status(400).json({
        message: "Usuario bloqueado temporalmente",
      });
    }

    //Validamos la contraseña
    const isMatch = await bcryptjs.compare(password, patientFound.password);

    if (!isMatch) {
      //Si la contraseña no coincide, incrementamos los intentos de inicio de sesión
      patientFound.loginAttemps = (patientFound.loginAttemps || 0) + 1;

      if (patientFound.loginAttemps >= 3) {
        //Si se alcanzan los 3 intentos, bloqueamos al usuario durante 15 minutos
        patientFound.timeOut = new Date(Date.now() + 15 * 60 * 1000);
        patientFound.loginAttemps = 0;
        await patientFound.save();

        return response.status(403).json({
          message: "Usuario bloqueado temporalmente",
        });
      }

      //Guardamos el paciente con sus valores
      await patientFound.save();

      return response.status(400).json({
        message: "Contraseña incorrecta",
      });
    }

    //Reseteamos los intentos de inicio de sesión y el tiempo de bloqueo si la contraseña es correcta
    patientFound.loginAttemps = 0;
    patientFound.timeOut = null;

    //Guardamos TODO
    await patientFound.save();

    //Generamos el token JWT
    const token = jsonwebtoken.sign(
      {
        id: patientFound._id,
        userType: "Patient",
      },
      config.JWT.SECRET,
      {
        expiresIn: "30d",
      },
    );

    //Guardamos el token en la cookie del cliente
    response.cookie("authCookie", token);

    //Devolvemos la respuesta del login
    return response.status(200).json({
      message: "Login exitoso",
      token,
    });
  } catch (error) {
    console.error("Error en el login:", error);

    return response.status(500).json({
      message: "Error interno del servidor",
    });
  }
};

export default patientLoginController;
