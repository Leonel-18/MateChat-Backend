import { sequelize } from "./models/index.js";

const syncDB = async () => {
  try {
    await sequelize.sync({ alter: true }); 
    console.log("Base de datos sincronizada correctamente.");
  } catch (error) {
    console.error("Error al sincronizar la base de datos:", error);
  } finally {
    await sequelize.close();
  }
};

syncDB();
