// Entry point. Railway / Heroku ejecutan `node server.js`.
require('dotenv').config();

const app = require('./src/app');
const sequelize = require('./config/db');
require('./src/models'); // registra asociaciones
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 3000;

sequelize
  .authenticate()
  .then(() => {
    logger.info('Conexión a la base de datos establecida.');
    // En producción se recomienda usar migrations. `alter: false` evita cambios automáticos.
    return sequelize.sync({ alter: false });
  })
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`API corriendo en puerto ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error('Error al iniciar: ' + (err.message || err));
    process.exit(1);
  });
