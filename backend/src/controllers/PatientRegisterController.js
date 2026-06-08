//Importamos TODO lo necesario
import nodemialer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
//Lo referente a la entidad
import patientModel from "../models/PatientModel.js";
import { config } from "../../config.js";

//Declaramos la constante que nos ayudará al registro del paciente
const patientRegisterController = {};

patientRegisterController.registerPatient = async (request, response) => {
  //Variables
  const {
    name,
    lastName,
    email,
    password,
    birthDate,
    phone,
    address,
    bloodType,
    phoneEmergencyContacts,
    isVerified,
    loginAttemps,
    timeOut,
  } = request.body;

  //Try catch
  try {
    /*//Verificamos existencia de email
    const existsEmail = patientModel.findOne({ email });

    //Si existe paciente, ERROR
    if (existsEmail) {
      return response
        .status(400)
        .json({ message: "Error al crear el paciente, registro existente" });
    }*/

    //Creamos la constante HASH
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    //Constante de código de verificación
    const verifyCode = crypto.randomBytes(3).toString("hex");

    //Parsemaos el único campo de arreglo

    //Creamos el token
    const token = jsonwebtoken.sign(
      {
        name,
        lastName,
        email,
        password: hashedPassword,
        birthDate,
        phone,
        address,
        bloodType,
        phoneEmergencyContacts,
        profilePhoto: request.file.path,
        public_id: request.file.filename,
        isVerified,
        loginAttemps,
        timeOut,
        verifyCode,
        userType: "Patient",
      },
      config.JWT.SECRET,
      { expiresIn: "15m" },
    );

    //Retornamos la respuesta con la cookie
    response.cookie("registrationCookie", token, {
      maxAge: 15 * 60 * 1000, //15 Minutos
    });

    //Creamos el transporter
    const transporter = nodemialer.createTransport({
      service: "gmail",
      auth: {
        user: config.EMAIL.USER,
        pass: config.EMAIL.PASSWORD,
      },
    });

    //Creación del mail options
    const mailOptions = {
      from: config.EMAIL.USER,
      to: email,
      subject: "Registro de cuenta",
      text: `Hola ${name}, tu código de verificación de cuenta es: ${verifyCode}, recuerda no compartir este código con nadie`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      //En caso de error
      if (error) {
        return response.status(404).json({
          message: "Error al enviar el correo, inténtelo de nuevo " + error,
        });
      }
      //Respuesta 200
      return response.status(200).json({
        message: "Correo enviado exitosamente, revisa tu bandeja de entrada",
      });
    });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

//Verificamos el código
patientRegisterController.verifyCode = async (request, response) => {
  //Constante que recibirá el código
  const { verifyCodeEmail } = request.body;

  //Try catch
  try {
    const token = request.cookies.registrationCookie;

    //Decodificamos
    const decoded = jsonwebtoken.verify(token, config.JWT.SECRET);

    const {
      verifyCode: storedCode,
      name,
      lastName,
      email,
      password,
      birthDate,
      phone,
      address,
      bloodType,
      phoneEmergencyContacts,
      profilePhoto,
      public_id,
      isVerified,
      loginAttemps,
      timeOut,
    } = decoded;

    if (verifyCodeEmail != storedCode) {
      return response
        .status(404)
        .json({ message: "Códigos no coinciden, inténtelo de nuevo" });
    }

    //Guardamos los valores
    const newPatient = new patientModel({
      name,
      lastName,
      email,
      password,
      birthDate,
      phone,
      address,
      bloodType,
      phoneEmergencyContacts,
      profilePhoto,
      public_id,
      isVerified: true,
      loginAttemps: 0,
      timeOut: null,
    });

    //Guardamos TODO
    await newPatient.save();

    //Limpiamos la cookie
    response.clearCookie("registrationCookie");

    //Respuesta 200
    return response
      .status(200)
      .json({ message: "Paciente registrado correctamente" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error 500 " + error });
  }
};

export default patientRegisterController;
