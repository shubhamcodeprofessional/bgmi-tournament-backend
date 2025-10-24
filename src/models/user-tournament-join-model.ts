import { DataTypes, Model } from "sequelize";
import { sequelize } from "../plugins/sequelize";

class UserTournamentJoinModel extends Model {
    userId!: string;
    teamId!: string;
    tournamentId!: string;
}

UserTournamentJoinModel.init(
{
    tournamentJoinId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4
    },
    teamId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
    },
    tournamentId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
    },
    created_on: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    modified_on: {
        type: DataTypes.DATE,
        allowNull: true,
    },
},
{
    sequelize,
    tableName: "user_tournaments_join",
    timestamps: false,
}
);

export default UserTournamentJoinModel;
