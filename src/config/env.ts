import dotenv from "dotenv"
dotenv.config()
const config = {
   port: process.env.PORT? Number(process.env.PORT) : 3000,
   jwt_secret:process.env.JWT_SECRET
}
if (!config.jwt_secret) {
    throw new Error("no JWT token defined")
}
export default config;
