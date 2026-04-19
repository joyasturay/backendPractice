import config from "../config/env";
import { Redis } from "@upstash/redis";

 const redisClient = new Redis({
  url: config.upstashUrl,
  token: config.upstashToken,
});

export default redisClient;