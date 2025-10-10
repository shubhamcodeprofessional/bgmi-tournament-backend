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
        if (!squadData.userId || !squadData.teamName) {
        return reply.status(400).send({
            status_code: 400,
            trace_id: traceId,
            message: "userId and teamName are required.",
        });
        }

        const requiredPlayers = [1, 2, 3, 4];
        const playerIdKeys = ["player1Id", "player2Id", "player3Id", "player4Id"] as const;
        const playerProfileNameKeys = ["player1ProfileName", "player2ProfileName", "player3ProfileName", "player4ProfileName"] as const;
        const playerWhatsappKeys = ["player1Whatsapp", "player2Whatsapp", "player3Whatsapp", "player4Whatsapp"] as const;

        for (let i = 0; i < requiredPlayers.length; i++) {
        if (
            !squadData[playerIdKeys[i]] ||
            !squadData[playerProfileNameKeys[i]] ||
            !squadData[playerWhatsappKeys[i]]
        ) {
            return reply.status(400).send({
            status_code: 400,
            trace_id: traceId,
            message: `Player ${requiredPlayers[i]} info (ID, Profile Name, WhatsApp) is required.`,
            });
        }
        }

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
