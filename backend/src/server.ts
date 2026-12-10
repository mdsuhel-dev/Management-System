import app from './app.js';
import { env } from './config/env.js';
import { pool } from './config/database.js';
import { logger } from './utils/logger.js';

const server = app.listen(env.PORT, () => {
  logger.info(`Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
});

// Graceful shutdown handler
const shutdown = async (signal: string) => {
  logger.info(`${signal} received. Closing HTTP server and database pool...`);
  server.close(async () => {
    try {
      await pool.end();
      logger.info('PostgreSQL pool closed. Exiting process.');
      process.exit(0);
    } catch (err) {
      logger.error('Error closing PostgreSQL pool', err);
      process.exit(1);
    }
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
