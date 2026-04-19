import dotenv from "dotenv"
dotenv.config()
const config = {
   port: process.env.PORT? Number(process.env.PORT) : 3000,
    jwt_secret: process.env.JWT_SECRET,
    mongoUri: process.env.MONGO_URI,
    upstashUrl: process.env.UPSTASH_REDIS_REST_URL,
  upstashToken:process.env.UPSTASH_REDIS_REST_TOKEN,
}
if (!config.jwt_secret) {
    throw new Error("no JWT token defined")
}
if (!config.upstashToken || !config.upstashUrl) {
    throw new Error('FATAL ERROR: Upstash Redis credentials are not defined.');
}
export default config;
