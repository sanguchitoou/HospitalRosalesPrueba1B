//Importamos EXPRESS
import express from "express";
//Importamos TODAS las rutas
//CRUDS Normales
import medicalEquipmentRoute from "./src/routes/MedicalEquipmentRoute.js";
import medicalMeetRoute from "./src/routes/MedicalMeetRoute.js";
import medicalRecordRoute from "./src/routes/MedicalRecordRoute.js";
import medicalSpecialityRoute from "./src/routes/MedicalSpecialityRoute.js";
//CRUD COMPLETO
import patientRoute from "./src/routes/PatientRoute.js";
import patientRegisterRoute from "./src/routes/PatientRegisterRoute.js";
import patientLoginRoute from "./src/routes/PatientLoginRoute.js";
import patientRecoveryPasswordRoute from "./src/routes/PatientRecoveryPasswordRoute.js";
//LOGOUT
import patientLogout from "./src/routes/LogoutRoute.js";

//Cookie Parser
import cookieParser from "cookie-parser";
import cors from "cors";

//Utilizamos EXPRESS
const app = express();

//Utilizamos las cookies
app.use(cookieParser());
//Utilizamos cors
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);

//Para solicitudes POSTMAN
app.use(express.json());

//RUTAS!!
//CRUDS Normales
app.use("/api/medicalEquipment", medicalEquipmentRoute);
app.use("/api/medicalMeet", medicalMeetRoute);
app.use("/api/medicalRecord", medicalRecordRoute);
app.use("/api/medicalSpeciality", medicalSpecialityRoute);

//CRUD COMPLETO
app.use("/api/patient", patientRoute);
app.use("/api/patientRegister", patientRegisterRoute);
app.use("/api/patientLogin", patientLoginRoute);
app.use("/api/patientRecoveryPassword", patientRecoveryPasswordRoute);

//LOGOUT
app.use("/api/logout", patientLogout);

export default app;
