import { DataTypes } from "sequelize";

const defineRefreshTokenModel = (sequelize) => {
  return sequelize.define(
    "RefreshToken",
    {
      token: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      tableName: "refresh_tokens",
      timestamps: false,
    }
  );
};

export default defineRefreshTokenModel;
