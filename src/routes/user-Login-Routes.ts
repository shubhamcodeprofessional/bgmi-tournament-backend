import fastify, { FastifyInstance } from "fastify";
import { loginUserController, getUserDataFromHeaderController } from "../controllers/user-Login-controller";

const userLoginRoutes = async (fastify: any) => {
    fastify.post("/", loginUserController);
    fastify.get("/user-data", getUserDataFromHeaderController);
}

export default userLoginRoutes;
