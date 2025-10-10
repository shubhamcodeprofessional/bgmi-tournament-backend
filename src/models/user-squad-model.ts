import { DataTypes, Model } from "sequelize";
import { sequelize } from "../plugins/sequelize";
import userRegisterModel from "./user-Register-model";

class UserSquadModel extends Model {
    teamId!: string;
    userId!: string;
    teamName!: string;

    player1Id!: string;
    player1ProfileName!: string;
    player1Whatsapp!: string;

    player2Id!: string;
    player2ProfileName!: string;
    player2Whatsapp!: string;

    player3Id!: string;
    player3ProfileName!: string;
    player3Whatsapp!: string;

    player4Id!: string;
    player4ProfileName!: string;
    player4Whatsapp!: string;

    substitute1Id?: string;
    substitute1ProfileName?: string;
    substitute1Whatsapp?: string;

    substitute2Id?: string;
    substitute2ProfileName?: string;
    substitute2Whatsapp?: string;
}

UserSquadModel.init(
    {
        teamId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        },
        userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "users", // Table name of userRegisterModel
            key: "userId",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
        },
        teamName: {
        type: DataTypes.STRING,
        allowNull: false,
        },

        // === Mandatory Players ===
        player1Id: { type: DataTypes.STRING, allowNull: false },
        player1ProfileName: { type: DataTypes.STRING, allowNull: false },
        player1Whatsapp: { type: DataTypes.STRING, allowNull: false },

        player2Id: { type: DataTypes.STRING, allowNull: false },
        player2ProfileName: { type: DataTypes.STRING, allowNull: false },
        player2Whatsapp: { type: DataTypes.STRING, allowNull: false },

        player3Id: { type: DataTypes.STRING, allowNull: false },
        player3ProfileName: { type: DataTypes.STRING, allowNull: false },
        player3Whatsapp: { type: DataTypes.STRING, allowNull: false },

        player4Id: { type: DataTypes.STRING, allowNull: false },
        player4ProfileName: { type: DataTypes.STRING, allowNull: false },
        player4Whatsapp: { type: DataTypes.STRING, allowNull: false },

        // === Optional Substitutes ===
        substitute1Id: { type: DataTypes.STRING, allowNull: true },
        substitute1ProfileName: { type: DataTypes.STRING, allowNull: true },
        substitute1Whatsapp: { type: DataTypes.STRING, allowNull: true },

        substitute2Id: { type: DataTypes.STRING, allowNull: true },
        substitute2ProfileName: { type: DataTypes.STRING, allowNull: true },
        substitute2Whatsapp: { type: DataTypes.STRING, allowNull: true },

        modified_on: {
        type: DataTypes.DATE,
        allowNull: true,
        },
        created_on: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        },
    },
    {
        sequelize,
        tableName: "user_squads",
    }
);

userRegisterModel.hasMany(UserSquadModel, {
  foreignKey: "userId",
  as: "squads",
  onDelete: "CASCADE",
});

UserSquadModel.belongsTo(userRegisterModel, {
  foreignKey: "userId",
  as: "user",
});

export default UserSquadModel;
