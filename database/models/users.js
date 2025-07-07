import { DataTypes } from "sequelize";

const defineUsuarioModel = (sequelize) => {
  return sequelize.define("Usuario",{
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      avatar: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "usuarios", 
      timestamps: true,
    }
  );
};

export default defineUsuarioModel;
