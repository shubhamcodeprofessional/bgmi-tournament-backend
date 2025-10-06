import userRegisterModel from "../models/user-Register-model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";
const JWT_EXPIRES_IN = "1m";
export const findUserByEmail = async (email) => {
    try {
        return await userRegisterModel.findOne({ where: { userEmail: email } });
    }
    catch (error) {
        throw new Error(`Error finding user by email: ${error.message}`);
    }
};
export const verifyPassword = async (inputPassword, storedPassword) => {
    try {
        return await bcrypt.compare(inputPassword, storedPassword);
    }
    catch (error) {
        throw new Error(`Error verifying password: ${error.message}`);
    }
};
export const generateToken = (payload) => {
    try {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    }
    catch (error) {
        throw new Error(`Error generating token: ${error.message}`);
    }
};
export const decodeToken = (token) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    }
    catch (error) {
        throw new Error(`Error decoding token: ${error.message}`);
    }
};
export const findUserById = async (userId) => {
    try {
        return await userRegisterModel.findOne({
            where: { userId },
            attributes: { exclude: ["userPassword"] },
        });
    }
    catch (error) {
        throw new Error(`Error finding user by ID: ${error.message}`);
    }
};
