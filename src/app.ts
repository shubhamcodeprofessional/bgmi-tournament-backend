import fastify from "fastify";
import pino from "pino";
import dotenv from "dotenv";
import cors from "@fastify/cors";
import fastifyCookie from "fastify-cookie";
import { sequelize, checkDatabaseConnection } from "./plugins/sequelize";
import bgmiTournamentsRoutes from "./routes";

dotenv.config();

const app = fastify({
    logger: pino({ level: "info" }),
});

// Register CORS plugin
app.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false
});


// Register fastify-cookie globally
app.register(fastifyCookie, {
    secret: process.env.COOKIE_SECRET || "your_secret_key",
    parseOptions: {},
});

app.register(bgmiTournamentsRoutes);


sequelize.sync();

let port = Number(process.env.PORT) || 3000;
const start = async () => {
    try {
        const dbStatus = await checkDatabaseConnection();
        if (!dbStatus.connected) {
            throw new Error(dbStatus.message);
        }

        await app.listen({ port: port });

        app.log.info(`Server listening on port ${port}`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};

start();

export default app;
