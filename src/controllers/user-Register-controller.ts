import { FastifyRequest, FastifyReply } from "fastify";

import * as userRegisterServices from "../services/user-register-services";

import { UserRegisterInterface } from "../interfaces/user-Register-interface";
import generateCustomUUID from "../utility/generateTraceId";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key"; 
const JWT_EXPIRES_IN = "19h"; 

export const registerUserController = async (
    request: FastifyRequest,
    reply: FastifyReply
) => {
    const createUser = request.body as UserRegisterInterface;
    const traceId = generateCustomUUID();

    try {
           if (!createUser.userEmail) {
            return reply.status(400).send({
                status_code: 400,
                message: "Business email is required.",
            });
        }
        const existingUser = await userRegisterServices.checkIfUserExists(createUser.userEmail);
        if (existingUser) {
            return reply.status(409).send({
                status_code: 409,
                trace_id: traceId,
                message: "User already registered! Please try another email.",
            });
        }

        const hashedPassword = await userRegisterServices.hashPasswordService(createUser.userPassword || "");

        const userData: Partial<UserRegisterInterface> = {
            ...createUser,
            userPassword: hashedPassword,
        };

        const savedData = await userRegisterServices.createUserService(userData);

        const tokenPayload = {
            userId: savedData.userId,
            userEmail: savedData.userEmail,
            userName: savedData.userName,
            user_cartItems: savedData.user_cartItems,
        };
        const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        return reply.status(201).send({
            status_code: 201,
            trace_id: traceId,
            message: "User registered successfully",
            userData: tokenPayload,
            token,
        });
    } catch (error) {
        return reply.status(500).send({
            status_code: 500,
            trace_id: traceId,
            message: "An error occurred during registration",
            error: (error as Error).message,
        });
    }
};

