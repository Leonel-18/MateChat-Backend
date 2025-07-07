// models/conversations.js
import { DataTypes } from "sequelize";

const defineConversationModel = (sequelize) => {
  return sequelize.define(
    "Conversation",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      is_group: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      tableName: "conversations",
      timestamps: true,
    }
  );
};

export default defineConversationModel;
