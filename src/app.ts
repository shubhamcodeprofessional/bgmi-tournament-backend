import fastify from "fastify";
import dotenv from "dotenv";
import cors from "@fastify/cors";
import fastifyCookie from "fastify-cookie";
import { sequelize, checkDatabaseConnection } from "./plugins/sequelize";
import bgmiTournamentsRoutes from "./routes";

dotenv.config(); // must be called first

const app = fastify({});

// CORS
app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false,
});

// Cookies
app.register(fastifyCookie, {
  secret: process.env.COOKIE_SECRET || "your_secret_key",
  parseOptions: {},
});

// Routes
app.register(bgmiTournamentsRoutes);

const port = Number(process.env.PORT) || 3000;

const start = async () => {
  try {
    const dbStatus = await checkDatabaseConnection();
    if (!dbStatus.connected) throw new Error(dbStatus.message);

    // Sync models only after DB is connected
    await sequelize.sync({ alter: true }); // optional: { force: true } for dev

    await app.listen({ port });
    console.log(`Server listening on port ${port}`);
  } catch (err) {
    console.error("Server failed to start:", err);
    process.exit(1);
  }
};

start();

export default app;
