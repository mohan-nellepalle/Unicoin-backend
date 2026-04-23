import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";

const bootstrap = async () => {
  app.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port}`);
  });
};
bootstrap().catch((err) => {
  logger.error("Failed to bootstrap server", { err });
  process.exit(1);
});
