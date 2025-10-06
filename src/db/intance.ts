import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
    process.env.DATABASE_NAME || '',
    process.env.DATABASE_USERNAME || '',
    process.env.DATABASE_PASSWORD || '',
    {
        host: process.env.DATABASE_HOST,
        dialect: 'postgres',
        port: Number(process.env.DB_PORT) || 5432,
        logging: false,
    }
);
