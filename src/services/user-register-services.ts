import userRegisterModel from "../models/user-Register-model";
import { UserRegisterInterface } from "../interfaces/user-Register-interface";
import bcrypt from "bcrypt";

export const checkIfUserExists = async (email: string) => {
    try {
        return await userRegisterModel.findOne({ where: { userEmail: email } });
    } catch (error) {
        throw new Error(`Error checking user existence: ${(error as Error).message}`);
    }
};

export const createUserService = async (userData: Partial<UserRegisterInterface>) => {
    try {
        console.log("👉 userData received in service:", userData);
        return await userRegisterModel.create(userData);
    } catch (error) {
        throw new Error(`Error creating user: ${(error as Error).message}`);
    }
};


export const hashPasswordService = async (password: string) => {
    try {
        return await bcrypt.hash(password, 10);
    } catch (error) {
        throw new Error(`Error hashing password: ${(error as Error).message}`);
    }
};
