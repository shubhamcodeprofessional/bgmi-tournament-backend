import UserSquadModel from "../models/user-squad-model";
import userRegisterModel from "../models/user-Register-model";
import { UserSquadInterface } from "../interfaces/user-squad-interface";

export const createSquad = async (data: UserSquadInterface) => {
    try {
        const user = await userRegisterModel.findByPk(data.userId);
        if (!user) throw new Error("User not found");

        const squad = await UserSquadModel.create({
        ...data,
        created_on: Date.now(),
        });

        return squad;
    } catch (error) {
        throw new Error(`Error creating squad: ${(error as Error).message}`);
    }
};

export const getAllSquads = async (userId?: string) => {
    try {
        const whereClause = userId ? { userId } : {};

        const squads = await UserSquadModel.findAll({
        where: whereClause,
        include: [
            {
            model: userRegisterModel,
            as: "user",
            attributes: ["userId", "userName", "userEmail", "userPhone"],
            },
        ],
        order: [["created_on", "DESC"]],
        });

        return squads;
    } catch (error) {
        throw new Error(`Error fetching squads: ${(error as Error).message}`);
    }
};


export const getSquadById = async (teamId: string) => {
    try {
        const squad = await UserSquadModel.findOne({
        where: { teamId },
        include: [
            {
            model: userRegisterModel,
            as: "user",
            attributes: ["userId", "userName", "userEmail", "userPhone"],
            },
        ],
        });

        if (!squad) throw new Error("Squad not found");
        return squad;
    } catch (error) {
        throw new Error(`Error fetching squad by ID: ${(error as Error).message}`);
    }
};

export const updateSquad = async (teamId: string, data: Partial<UserSquadInterface>) => {
    try {
        const squad = await UserSquadModel.findByPk(teamId);
        if (!squad) throw new Error("Squad not found");

        await squad.update({
        ...data,
        modified_on: new Date(),
        });

        return squad;
    } catch (error) {
        throw new Error(`Error updating squad: ${(error as Error).message}`);
    }
};


export const deleteSquad = async (teamId: string) => {
    try {
        const squad = await UserSquadModel.findByPk(teamId);
        if (!squad) throw new Error("Squad not found");

        await squad.destroy();
        return { message: "Squad deleted successfully" };
    } catch (error) {
        throw new Error(`Error deleting squad: ${(error as Error).message}`);
    }
};
