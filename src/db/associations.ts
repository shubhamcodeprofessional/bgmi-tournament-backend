// associations.ts (example)
import UserTournamentJoinModel from "../models/user-tournament-join-model";
import UserTournamentModel from "../models/user-tournament-model";
import UserSquadModel from "../models/user-squad-model";
import userRegisterModel from "../models/user-Register-model";

UserTournamentJoinModel.belongsTo(UserTournamentModel, {
    foreignKey: "tournamentId",
    as: "user_tournaments",
});

UserTournamentJoinModel.belongsTo(UserSquadModel, {
    foreignKey: "teamId",
    as: "user_squads",
});

UserTournamentJoinModel.belongsTo(userRegisterModel, {
    foreignKey: "userId",
    as: "users",
});
