import UserTournamentModel from "../models/user-tournament-model";
import { UserTournamentInterface } from "../interfaces/user-tournament-info";

// 🟢 Create Tournament
export const createTournament = async (data: UserTournamentInterface) => {
  try {
    const tournament = await UserTournamentModel.create({
      ...data,
      created_on: new Date(),
    });

    return tournament;
  } catch (error) {
    throw new Error(`Error creating tournament: ${(error as Error).message}`);
  }
};

// 🟡 Get All Tournaments (optional filter by status)
export const getAllTournaments = async (status?: "open" | "recent") => {
  try {
    const whereClause = status ? { status } : {};

    const tournaments = await UserTournamentModel.findAll({
      where: whereClause,
      order: [["created_on", "DESC"]],
    });

    return tournaments;
  } catch (error) {
    throw new Error(`Error fetching tournaments: ${(error as Error).message}`);
  }
};

// 🔵 Get Tournament by ID
export const getTournamentById = async (tournamentId: string) => {
  try {
    const tournament = await UserTournamentModel.findByPk(tournamentId);
    if (!tournament) throw new Error("Tournament not found");

    return tournament;
  } catch (error) {
    throw new Error(`Error fetching tournament by ID: ${(error as Error).message}`);
  }
};

// 🟠 Update Tournament
export const updateTournament = async (
  tournamentId: string,
  data: Partial<UserTournamentInterface>
) => {
  try {
    const tournament = await UserTournamentModel.findByPk(tournamentId);
    if (!tournament) throw new Error("Tournament not found");

    await tournament.update({
      ...data,
      modified_on: new Date(),
    });

    return tournament;
  } catch (error) {
    throw new Error(`Error updating tournament: ${(error as Error).message}`);
  }
};

// 🔴 Delete Tournament
export const deleteTournament = async (tournamentId: string) => {
  try {
    const tournament = await UserTournamentModel.findByPk(tournamentId);
    if (!tournament) throw new Error("Tournament not found");

    await tournament.destroy();
    return { message: "Tournament deleted successfully" };
  } catch (error) {
    throw new Error(`Error deleting tournament: ${(error as Error).message}`);
  }
};
