import "@fastify/cookie";

declare module "fastify" {
    interface FastifyReply {
        setCookie(name: string, value: string, options?: fastifyCookie.CookieSerializeOptions): this;
    }
}

