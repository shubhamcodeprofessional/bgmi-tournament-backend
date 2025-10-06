import fastify from "fastify";

const app = fastify({
    logger: {
        level: "info",
        transport: {
            target: "pino-pretty", // optional, for pretty console output
            options: {
                colorize: true,
                translateTime: "SYS:standard",
                ignore: "pid,hostname",
            },
        },
    },
});
