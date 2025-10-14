import { FastifyInstance } from "fastify";
import UserRegisterRoutes from "../routes/user-Register-Routes";
import userLoginRoutes from "../routes/user-Login-Routes";
import SquadRoutes from "./user-squad-routes";
import TournamentRoutes from "./user-tournament-routes";

const basePrefix = "/bgmiTournaments/api/";

export default async function bgmiTournamentsRoutes(app: FastifyInstance) {

    app.register(UserRegisterRoutes, { prefix: `${basePrefix}user/register` });
    app.register(userLoginRoutes, { prefix: `${basePrefix}user/login` });
    app.register(SquadRoutes, { prefix: `${basePrefix}user/squad/register`})
    app.register(TournamentRoutes, { prefix: `${basePrefix}user/tournaments`})
}
