import { DataTypes } from "sequelize";

const defineMensajesModel = (sequelize) => {
  return sequelize.define(
    "Mensajes",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      emisor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      receptor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      mensaje: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      read: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
    },
    {
      tableName: "mensajes",
      timestamps: true,
    }
  );
};

export default defineMensajesModel;
