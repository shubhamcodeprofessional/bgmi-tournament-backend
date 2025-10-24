import fastify from "fastify";
import dotenv from "dotenv";
import cors from "@fastify/cors";
import fastifyCookie from "fastify-cookie";
import { sequelize, checkDatabaseConnection } from "./plugins/sequelize";
import bgmiTournamentsRoutes from "./routes";
import './db/associations';

dotenv.config(); 

const app = fastify({});

app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false,
});

app.register(fastifyCookie, {
  secret: process.env.COOKIE_SECRET || "your_secret_key",
  parseOptions: {},
});

app.register(bgmiTournamentsRoutes);

const port = Number(process.env.PORT) || 3001;

const start = async () => {
  try {
    const dbStatus = await checkDatabaseConnection();
    if (!dbStatus.connected) throw new Error(dbStatus.message);

    await sequelize.sync({ alter: true }); 

    await app.listen({ port, host: "0.0.0.0" });
    console.log(`Server listening on port ${port}`);
  } catch (err) {
    console.error("Server failed to start:", err);
    process.exit(1);
  }
};

start();

export default app;
