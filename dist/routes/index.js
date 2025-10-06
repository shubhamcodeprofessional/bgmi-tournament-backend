import UserRegisterRoutes from "../routes/user-Register-Routes";
import userLoginRoutes from "../routes/user-Login-Routes";
const basePrefix = "/bgmiTournaments/api/";
export default async function bgmiTournamentsRoutes(app) {
    app.register(UserRegisterRoutes, { prefix: `${basePrefix}user/register` });
    app.register(userLoginRoutes, { prefix: `${basePrefix}user/login` });
}
