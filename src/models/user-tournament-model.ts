import { DataTypes, Model } from "sequelize";
import { sequelize } from "../plugins/sequelize";

class UserTournamentModel extends Model {
  tournamentId!: string;
  tournamentName!: string;
  status!: "open" | "recent";
  dateTime!: string;
  firstPrize!: string;
  secondPrize!: string;
  thirdPrize!: string;
  matchFees!: string;
  map!: string;
  teamType!: "solo" | "duo" | "squad";
}

UserTournamentModel.init(
  {
    tournamentId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    tournamentName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("open", "recent"),
      allowNull: false,
      defaultValue: "open",
    },
    dateTime: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    firstPrize: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    secondPrize: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    thirdPrize: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    matchFees: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    map: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    teamType: {
      type: DataTypes.ENUM("solo", "duo", "squad"),
      allowNull: false,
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
    tableName: "user_tournaments",
    timestamps: false,
  }
);

export default UserTournamentModel;
