import { FastifyRequest, FastifyReply } from "fastify";
import * as userSquadServices from "../services/user-squad-services";
import { UserSquadInterface } from "../interfaces/user-squad-interface";
import generateCustomUUID from "../utility/generateTraceId";

export const createSquadController = async (
    request: FastifyRequest,
    reply: FastifyReply
    ) => {
    const traceId = generateCustomUUID();
    const squadData = request.body as UserSquadInterface;

    try {
        // Basic validation
        if (!squadData.userId || !squadData.teamName) {
        return reply.status(400).send({
            status_code: 400,
            trace_id: traceId,
            message: "userId and teamName are required.",
        });
        }

        // Check at least 1 player data is provided
        const playerSets = [
        ["player1Id", "player1ProfileName", "player1Whatsapp"],
        ["player2Id", "player2ProfileName", "player2Whatsapp"],
        ["player3Id", "player3ProfileName", "player3Whatsapp"],
        ["player4Id", "player4ProfileName", "player4Whatsapp"],
        ] as const;

        const validPlayers = playerSets.filter(([id, name, phone]) => 
        squadData[id] && squadData[name] && squadData[phone]
        );

        if (validPlayers.length === 0) {
        return reply.status(400).send({
            status_code: 400,
            trace_id: traceId,
            message: "At least one player info (ID, Profile Name, WhatsApp) is required.",
        });
        }

        // Create squad
        const createdSquad = await userSquadServices.createSquad(squadData);

        return reply.status(201).send({
        status_code: 201,
        trace_id: traceId,
        message: "Squad created successfully",
        data: createdSquad,
        });
    } catch (error) {
        return reply.status(500).send({
        status_code: 500,
        trace_id: traceId,
        message: "Error creating squad",
        error: (error as Error).message,
        });
    }
};


export const getAllSquadsController = async (
    request: FastifyRequest,
    reply: FastifyReply
    ) => {
    const traceId = generateCustomUUID();
    const { userId } = request.query as { userId?: string };

    try {
        const squads = await userSquadServices.getAllSquads(userId);

        return reply.status(200).send({
        status_code: 200,
        trace_id: traceId,
        message: "Squads fetched successfully",
        count: squads.length,
        data: squads,
        });
    } catch (error) {
        return reply.status(500).send({
        status_code: 500,
        trace_id: traceId,
        message: "Error fetching squads",
        error: (error as Error).message,
        });
    }
};

export const getSquadByIdController = async (
    request: FastifyRequest,
    reply: FastifyReply
    ) => {
    const traceId = generateCustomUUID();
    const { teamId } = request.params as { teamId: string };

    try {
        const squad = await userSquadServices.getSquadById(teamId);

        return reply.status(200).send({
        status_code: 200,
        trace_id: traceId,
        message: "Squad fetched successfully",
        data: squad,
        });
    } catch (error) {
        return reply.status(404).send({
        status_code: 404,
        trace_id: traceId,
        message: "Squad not found",
        error: (error as Error).message,
        });
    }
};


export const updateSquadController = async (
    request: FastifyRequest,
    reply: FastifyReply
    ) => {
    const traceId = generateCustomUUID();
    const { teamId } = request.params as { teamId: string };
    const updateData = request.body as Partial<UserSquadInterface>;

    try {
        const updatedSquad = await userSquadServices.updateSquad(teamId, updateData);

        return reply.status(200).send({
        status_code: 200,
        trace_id: traceId,
        message: "Squad updated successfully",
        data: updatedSquad,
        });
    } catch (error) {
        return reply.status(500).send({
        status_code: 500,
        trace_id: traceId,
        message: "Error updating squad",
        error: (error as Error).message,
        });
    }
};


export const deleteSquadController = async (
    request: FastifyRequest,
    reply: FastifyReply
    ) => {
    const traceId = generateCustomUUID();
    const { teamId } = request.params as { teamId: string };

    try {
        const result = await userSquadServices.deleteSquad(teamId);

        return reply.status(200).send({
        status_code: 200,
        trace_id: traceId,
        message: result.message,
        });
    } catch (error) {
        return reply.status(500).send({
        status_code: 500,
        trace_id: traceId,
        message: "Error deleting squad",
        error: (error as Error).message,
        });
    }
};
