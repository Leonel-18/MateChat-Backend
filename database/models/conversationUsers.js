// models/conversationUsers.js
import { DataTypes } from "sequelize";

const defineConversationUserModel = (sequelize) => {
  return sequelize.define(
    "ConversationUser",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      conversation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "conversation_users",
      timestamps: true,
    }
  );
};

export default defineConversationUserModel;
