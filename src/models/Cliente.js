const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const { v4: uuidv4 } = require('uuid');

const Cliente = sequelize.define('Cliente', {
  id: { type: DataTypes.UUID, defaultValue: uuidv4, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: true, unique: true },
  telefono: { type: DataTypes.STRING },
  documento: { type: DataTypes.STRING, allowNull: true, unique: true }
});

module.exports = Cliente;
