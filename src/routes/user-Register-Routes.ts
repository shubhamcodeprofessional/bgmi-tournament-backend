import { registerUserController } from '../controllers/user-Register-controller';
import fastify, { FastifyInstance } from "fastify";

const UserRegisterRoutes = async (fastify: any) => {
    fastify.post("/",  registerUserController);
}

export default UserRegisterRoutes;
