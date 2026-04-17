const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const { v4: uuidv4 } = require('uuid');

const Cabana = sequelize.define('Cabana', {
  id: { type: DataTypes.UUID, defaultValue: uuidv4, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  precio_noche: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  capacidad: { type: DataTypes.INTEGER, allowNull: false },
  ubicacion: { type: DataTypes.STRING },
  activa: { type: DataTypes.BOOLEAN, defaultValue: true }
});

module.exports = Cabana;
