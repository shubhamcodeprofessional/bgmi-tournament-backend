import {
  createTournamentController,
  getAllTournamentsController,
  getTournamentByIdController,
  updateTournamentController,
  deleteTournamentController,
  joinTournamentController,
  getJoinedTournamentInfoController
} from "../controllers/user-tournament-controller";
import { FastifyInstance } from "fastify";

const TournamentRoutes = async (fastify: FastifyInstance) => {
  // 🟢 Create Tournament
  fastify.post("/", createTournamentController);

  // 🟡 Get All Tournaments (optional ?status=open|recent)
  fastify.get("/", getAllTournamentsController);

  // 🔵 Get Tournament by ID
  fastify.get("/:tournamentId", getTournamentByIdController);

  // 🟠 Update Tournament
  fastify.put("/:tournamentId", updateTournamentController);

  // 🔴 Delete Tournament
  fastify.delete("/:tournamentId", deleteTournamentController);

  fastify.post("/join", joinTournamentController);

  fastify.get("/joined/:userId", getJoinedTournamentInfoController);
};

export default TournamentRoutes;
