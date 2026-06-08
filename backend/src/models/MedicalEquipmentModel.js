//Importamos mongoose
import { model, Schema } from "mongoose";

//Creamos el SCHEMA
const medicalEquipmentSchema = new Schema(
  {
    equipmentName: {
      type: String,
    },
    description: {
      type: String,
    },
    brand: {
      type: String,
    },
    model: {
      type: String,
    },
    purchaseDate: {
      type: Date,
    },
    maintenanceDate: {
      type: Date,
    },
    location: {
      type: String,
    },
    image: {
      type: String,
    },
    public_id: {
      type: String,
    },
    status: {
      type: Boolean,
    },
    isAvailable: {
      type: Date,
    },
  },
  {
    //Valores predefinidos
    timestamps: true,
    strict: false,
  },
);

export default model(
  "MedicalEquipment",
  medicalEquipmentSchema
);
