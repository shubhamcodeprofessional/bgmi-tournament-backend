import userRegisterModel from "../models/user-Register-model";
import bcrypt from "bcrypt";
export const checkIfUserExists = async (email) => {
    try {
        return await userRegisterModel.findOne({ where: { userEmail: email } });
    }
    catch (error) {
        throw new Error(`Error checking user existence: ${error.message}`);
    }
};
export const createUserService = async (userData) => {
    try {
        return await userRegisterModel.create(userData);
    }
    catch (error) {
        throw new Error(`Error creating user: ${error.message}`);
    }
};
export const hashPasswordService = async (password) => {
    try {
        return await bcrypt.hash(password, 10);
    }
    catch (error) {
        throw new Error(`Error hashing password: ${error.message}`);
    }
};
