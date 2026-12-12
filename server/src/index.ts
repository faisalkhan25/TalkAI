import app from "./app.js";

import { env } from "./config/env-variables-config.js";
import { logger } from "./config/logger.js";


const PORT = env.PORT;
const environment = env.NODE_ENV;
app.listen(PORT, () => { 
    logger.info({ port: PORT, env: environment }, "Server started");
});