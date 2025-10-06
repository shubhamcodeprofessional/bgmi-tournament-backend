import { FastifyRequest, FastifyReply } from "fastify";

import * as userLoginServices from "../services/user-login-services";
import { userLoginInterface } from "../interfaces/user-Login-interface";
import generateCustomUUID from "../utility/generateTraceId";

export const loginUserController = async (
    request: FastifyRequest,
    reply: FastifyReply
) => {
    const { userEmail, userPassword } = request.body as userLoginInterface;
    const traceId = generateCustomUUID();

    try {
        if (!userEmail) {
            return reply.status(400).send({
                status_code: 400,
                message: "Login email is required.",
            });
        }
        const user = await userLoginServices.findUserByEmail(userEmail);

        if (!user) {
            return reply.status(404).send({
                status_code: 404,
                trace_id: traceId,
                message: "User not found",
            });
        }

        const isPasswordValid = await userLoginServices.verifyPassword(userPassword || "", user.userPassword || "");
        if (!isPasswordValid) {
            return reply.status(401).send({
                status_code: 401,
                trace_id: traceId,
                message: "Invalid credentials",
            });
        }

        const tokenPayload = {
            userId: user.userId,
            userEmail: user.userEmail,
            userName: user.userName,
        };
        
        const token = userLoginServices.generateToken(tokenPayload);
        const decodedPayload = userLoginServices.decodeToken(token); 
        const fullUserData = await userLoginServices.findUserById(user.userId);
        

        return reply.status(200).send({
            status_code: 200,
            trace_id: traceId,
            message: "Logged in successfully",
            userData: fullUserData,
            token,
        });
    } catch (err) {
        return reply.status(500).send({
            status_code: 500,
            trace_id: traceId,
            message: "An error occurred during login",
            error: err instanceof Error ? err.message : String(err),
        });
    }
};

export const getUserDataFromHeaderController = async (
    request: FastifyRequest,
    reply: FastifyReply
) => {
    const traceId = generateCustomUUID();

    try {
        const token = request.headers["authorization"]?.split(" ")[1];

        if (!token) {
            return reply.status(401).send({
                status_code: 401,
                trace_id: traceId,
                message: "No authentication token found in headers",
            });
        }

        let decodedData;
        try {
            decodedData = userLoginServices.decodeToken(token) as { userId: string };
        } catch (error) {
            return reply.status(401).send({
                status_code: 401,
                trace_id: traceId,
                message: "Invalid or expired authentication token",
                error: (error as Error).message,
            });
        }

        const fullUserData = await userLoginServices.findUserById(decodedData.userId);

        if (!fullUserData) {
            return reply.status(404).send({
                status_code: 404,
                trace_id: traceId,
                message: "User not found in the database",
            });
        }

        return reply.status(200).send({
            status_code: 200,
            trace_id: traceId,
            userData: fullUserData,
        });
    } catch (error) {
        return reply.status(500).send({
            status_code: 500,
            trace_id: traceId,
            message: "An error occurred while retrieving user data",
            error: (error as Error).message,
        });
    }
};

