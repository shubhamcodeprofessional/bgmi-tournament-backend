import { registerUserController } from '../controllers/user-Register-controller';
const UserRegisterRoutes = async (fastify) => {
    fastify.post("/", registerUserController);
};
export default UserRegisterRoutes;
