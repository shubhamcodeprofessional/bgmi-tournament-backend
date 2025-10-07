import userRegisterModel from "../models/user-Register-model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRegisterInterface } from "../interfaces/user-Register-interface";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";
const JWT_EXPIRES_IN = "10h";

export const findUserByEmail = async (email: string) => {
    try {
        return await userRegisterModel.findOne({ where: { userEmail: email } });
    } catch (error) {
        throw new Error(`Error finding user by email: ${(error as Error).message}`);
    }
};

export const verifyPassword = async (inputPassword: string, storedPassword: string) => {
    try {
        return await bcrypt.compare(inputPassword, storedPassword);
    } catch (error) {
        throw new Error(`Error verifying password: ${(error as Error).message}`);
    }
};

export const generateToken = (payload: object) => {
    try {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    } catch (error) {
        throw new Error(`Error generating token: ${(error as Error).message}`);
    }
};

export const decodeToken = (token: string) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        throw new Error(`Error decoding token: ${(error as Error).message}`);
    }
};

export const findUserById = async (userId: string) => {
    try {
        return await userRegisterModel.findOne({
            where: { userId },
            attributes: { exclude: ["userPassword"] },
        });
    } catch (error) {
        throw new Error(`Error finding user by ID: ${(error as Error).message}`);
    }
};
