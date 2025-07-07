import { Sequelize } from "sequelize";
import { dbConfig } from "../config.js";
import defineUsuarioModel from "./users.js";
import defineRefreshTokenModel from "./refreshToken.js";
import defineMensajesModel from "./mensajes.js";
import defineConversationUserModel from "./conversationUsers.js";
import defineConversationModel from "./conversations.js";

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
  }
);

// Definir modelos
const Usuario = defineUsuarioModel(sequelize);
const Mensajes = defineMensajesModel(sequelize);
const RefreshToken = defineRefreshTokenModel(sequelize);
const Conversation = defineConversationModel(sequelize);
const ConversationUser = defineConversationUserModel(sequelize);

// Relaciones para el token del usuario
Usuario.hasMany(RefreshToken, { foreignKey: "userId" });
RefreshToken.belongsTo(Usuario, { foreignKey: "userId" });

// Relaciones para que el usuario lo pueda relacionar con su emisor y con su receptor
Usuario.hasMany(Mensajes, { foreignKey: "emisor_id", as: "mensajesEnviados" });
Usuario.hasMany(Mensajes, {
  foreignKey: "receptor_id",
  as: "mensajesRecibidos",
});

Mensajes.belongsTo(Usuario, { foreignKey: "emisor_id", as: "emisor" });
Mensajes.belongsTo(Usuario, { foreignKey: "receptor_id", as: "receptor" });

//  Relaciones para la tabla conversations
Conversation.belongsToMany(Usuario, {
  through: ConversationUser,
  foreignKey: "conversation_id",
  otherKey: "user_id",
  as: "usuarios",
});

Usuario.belongsToMany(Conversation, {
  through: ConversationUser,
  foreignKey: "user_id",
  otherKey: "conversation_id",
  as: "conversaciones",
});

// Un mensaje pertenece a una conversación
Conversation.hasMany(Mensajes, { foreignKey: "conversation_id" });
Mensajes.belongsTo(Conversation, { foreignKey: "conversation_id" });

export {
  sequelize,
  Usuario,
  RefreshToken,
  Mensajes,
  Conversation,
  ConversationUser,
};
