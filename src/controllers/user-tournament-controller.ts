import { FastifyRequest, FastifyReply } from "fastify";
import * as userTournamentServices from "../services/user-tournament-services";
import { UserTournamentInterface } from "../interfaces/user-tournament-info";
import generateCustomUUID from "../utility/generateTraceId";

// 🟢 Create Tournament
export const createTournamentController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const data = request.body as UserTournamentInterface;

  try {
    // Basic validation
    if (
      !data.tournamentName ||
      !data.dateTime ||
      !data.map ||
      !data.teamType ||
      !data.firstPrize ||
      !data.secondPrize ||
      !data.thirdPrize ||
      !data.matchFees
    ) {
      return reply.status(400).send({
        status_code: 400,
        trace_id: traceId,
        message: "All tournament details are required.",
      });
    }

    const tournament = await userTournamentServices.createTournament(data);

    return reply.status(201).send({
      status_code: 201,
      trace_id: traceId,
      message: "Tournament created successfully",
      data: tournament,
    });
  } catch (error) {
    return reply.status(500).send({
      status_code: 500,
      trace_id: traceId,
      message: "Error creating tournament",
      error: (error as Error).message,
    });
  }
};

// 🟡 Get All Tournaments
export const getAllTournamentsController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const { status } = request.query as { status?: "open" | "recent" };

  try {
    const tournaments = await userTournamentServices.getAllTournaments(status);

    return reply.status(200).send({
      status_code: 200,
      trace_id: traceId,
      message: "Tournaments fetched successfully",
      count: tournaments.length,
      data: tournaments,
    });
  } catch (error) {
    return reply.status(500).send({
      status_code: 500,
      trace_id: traceId,
      message: "Error fetching tournaments",
      error: (error as Error).message,
    });
  }
};

// 🔵 Get Tournament by ID
export const getTournamentByIdController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const { tournamentId } = request.params as { tournamentId: string };

  try {
    const tournament = await userTournamentServices.getTournamentById(tournamentId);

    return reply.status(200).send({
      status_code: 200,
      trace_id: traceId,
      message: "Tournament fetched successfully",
      data: tournament,
    });
  } catch (error) {
    return reply.status(404).send({
      status_code: 404,
      trace_id: traceId,
      message: "Tournament not found",
      error: (error as Error).message,
    });
  }
};

// 🟠 Update Tournament
export const updateTournamentController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const { tournamentId } = request.params as { tournamentId: string };
  const updateData = request.body as Partial<UserTournamentInterface>;

  try {
    const updatedTournament = await userTournamentServices.updateTournament(
      tournamentId,
      updateData
    );

    return reply.status(200).send({
      status_code: 200,
      trace_id: traceId,
      message: "Tournament updated successfully",
      data: updatedTournament,
    });
  } catch (error) {
    return reply.status(500).send({
      status_code: 500,
      trace_id: traceId,
      message: "Error updating tournament",
      error: (error as Error).message,
    });
  }
};

// 🔴 Delete Tournament
export const deleteTournamentController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const { tournamentId } = request.params as { tournamentId: string };

  try {
    const result = await userTournamentServices.deleteTournament(tournamentId);

    return reply.status(200).send({
      status_code: 200,
      trace_id: traceId,
      message: result.message,
    });
  } catch (error) {
    return reply.status(500).send({
      status_code: 500,
      trace_id: traceId,
      message: "Error deleting tournament",
      error: (error as Error).message,
    });
  }
};



// 🟢 Join Tournament Controller
export const joinTournamentController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const { userId, teamId, tournamentId } = request.body as {
    userId: string;
    teamId: string;
    tournamentId: string;
  };

  try {
    if (!userId || !teamId || !tournamentId) {
      return reply.status(400).send({
        status_code: 400,
        trace_id: traceId,
        message: "userId, teamId, and tournamentId are required.",
      });
    }

    const joinedTournament = await userTournamentServices.joinTournament(
      userId,
      teamId,
      tournamentId
    );

    return reply.status(201).send({
      status_code: 201,
      trace_id: traceId,
      message: "User joined the tournament successfully",
      data: joinedTournament,
    });
  } catch (error) {
    return reply.status(500).send({
      status_code: 500,
      trace_id: traceId,
      message: "Error joining tournament",
      error: (error as Error).message,
    });
  }
};


// 🔵 Get Joined Tournament Info
export const getJoinedTournamentInfoController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const traceId = generateCustomUUID();
  const { userId } = request.params as { userId: string };

  try {
    const joinedData = await userTournamentServices.getJoinedTournamentInfo(userId);

    if (!joinedData || joinedData.length === 0) {
      return reply.status(404).send({
        status_code: 404,
        trace_id: traceId,
        message: "No joined tournaments found for this user",
      });
    }

    return reply.status(200).send({
      status_code: 200,
      trace_id: traceId,
      message: "Joined tournament info fetched successfully",
      count: joinedData.length,
      data: joinedData,
    });
  } catch (error) {
    return reply.status(500).send({
      status_code: 500,
      trace_id: traceId,
      message: "Error fetching joined tournament info",
      error: (error as Error).message,
    });
  }
};
