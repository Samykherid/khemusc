const app = require('./app');
const sequelize = require('./config/db');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    logger.info('Database connection has been established successfully.');
    
    app.listen(PORT, () => {
      logger.info(`Server is running on ${process.env.APP_URL || `http://localhost:${PORT}`}`);
    });
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
}

startServer();
