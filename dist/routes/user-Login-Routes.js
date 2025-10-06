import { loginUserController, getUserDataFromHeaderController } from "../controllers/user-Login-controller";
const userLoginRoutes = async (fastify) => {
    fastify.post("/", loginUserController);
    fastify.get("/user-data", getUserDataFromHeaderController);
};
export default userLoginRoutes;
