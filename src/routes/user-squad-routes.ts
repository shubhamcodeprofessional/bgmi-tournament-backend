import { createSquadController, getAllSquadsController } from "../controllers/user-squad-controller";
import { FastifyInstance } from "fastify";

const SquadRoutes = async (fastify: FastifyInstance) => {
  // Create a new squad
  fastify.post("/", createSquadController);
  fastify.get("/", getAllSquadsController);

  // You can later add more routes like:
  // fastify.get("/", getAllSquadsController);
  // fastify.get("/:id", getSquadByIdController);
  // fastify.put("/:id", updateSquadController);
  // fastify.delete("/:id", deleteSquadController);
};

export default SquadRoutes;
