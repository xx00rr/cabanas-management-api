const { Sequelize } = require('sequelize');
require('dotenv').config();

// Si existe DATABASE_URL (Railway / Heroku), se usa esa conexión directamente.
// En caso contrario, se usan variables separadas (DB_HOST, DB_USER, etc.).
let sequelize;

if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: process.env.DB_DIALECT || 'postgres',
    protocol: process.env.DB_DIALECT || 'postgres',
    logging: false,
    dialectOptions: {
      ssl: process.env.NODE_ENV === 'production'
        ? { require: true, rejectUnauthorized: false }
        : false
    }
  });
} else {
  sequelize = new Sequelize({
    dialect: process.env.DB_DIALECT || 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'cabañas',
    logging: false
  });
}

module.exports = sequelize;
