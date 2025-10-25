import UserTournamentModel from "../models/user-tournament-model";
import { UserTournamentInterface } from "../interfaces/user-tournament-info";
import UserTournamentJoinModel from "../models/user-tournament-join-model";
import UserSquadModel from "../models/user-squad-model";
import userRegisterModel from "../models/user-Register-model";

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


// 🟢 Join Tournament
export const joinTournament = async (userId: string, teamId: string, tournamentId: string) => {
  try {
    // Basic validation
    if (!userId || !teamId || !tournamentId) {
      throw new Error("userId, teamId, and tournamentId are required");
    }

    // Optional: Check if already joined (prevent duplicate entry)
    const existingEntry = await UserTournamentJoinModel.findOne({
      where: { userId, teamId, tournamentId },
    });
    if (existingEntry) {
      throw new Error("User has already joined this tournament with the same team");
    }

    // Create a new join record
    const joinedTournament = await UserTournamentJoinModel.create({
      userId,
      teamId,
      tournamentId,
      joined_on: new Date(),
    });

    return joinedTournament;
  } catch (error) {
    throw new Error(`Error joining tournament: ${(error as Error).message}`);
  }
};


export const getJoinedTournamentInfo = async (userId: string) => {
  try {
    if (!userId) throw new Error("userId is required");

    const joinedTournaments = await UserTournamentJoinModel.findAll({
      where: { userId },
      include: [
        {
          model: UserTournamentModel,
          as: "user_tournaments",
          attributes: [
            "tournamentName",
            "dateTime",
            "map",
            "firstPrize",
            "secondPrize",
            "thirdPrize",
            "matchFees"
          ],
        },
        {
          model: UserSquadModel,
          as: "user_squads",
          attributes: ["teamName", "player1ProfileName", "player1Whatsapp", "player2ProfileName", "player2Whatsapp", "player3ProfileName", "player3Whatsapp", "player4ProfileName", "player4Whatsapp"],
        },
        {
          model: userRegisterModel,
          as: "users",
          attributes: ["userId", "userName", "userEmail"],
        },
      ],
      attributes: ["created_on"],
      order: [["created_on", "DESC"]],
    });

    return joinedTournaments;
  } catch (error) {
    throw new Error(
      `Error fetching joined tournament info: ${(error as Error).message}`
    );
  }
};
