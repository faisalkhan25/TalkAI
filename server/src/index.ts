import app from "./app.js";
import { env } from "./config/env-variables-config.js";
import { logger } from "./config/logger.js";


const PORT = env.PORT;
app.listen(PORT, () => {
    logger.info({ port: env.PORT, env: env.NODE_ENV }, "Server started");
})