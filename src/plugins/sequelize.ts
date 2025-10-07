import dotenv from "dotenv";
dotenv.config();
import { Sequelize } from "sequelize";

let sequelize: Sequelize;

if (process.env.NODE_ENV === "production") {
  sequelize = new Sequelize(process.env.DATABASE_URL!, {
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
  });
} else {
  sequelize = new Sequelize(
    process.env.DATABASE_NAME!,
    process.env.DATABASE_USERNAME!,
    process.env.DATABASE_PASSWORD!,
    {
      host: process.env.DATABASE_HOST || "localhost",
      port: Number(process.env.DATABASE_PORT) || 5432,
      dialect: "postgres",
      logging: false,
    }
  );
}

const checkDatabaseConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");
    return { connected: true, message: "Database connected successfully" };
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
    return { connected: false, message: "Database connection failed", error };
  }
};

export { sequelize, checkDatabaseConnection };
