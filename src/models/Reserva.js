const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const { v4: uuidv4 } = require('uuid');

const Reserva = sequelize.define('Reserva', {
  id: { type: DataTypes.UUID, defaultValue: uuidv4, primaryKey: true },
  cabana_id: { type: DataTypes.UUID, allowNull: false },
  usuario_id: { type: DataTypes.UUID, allowNull: true },
  cliente_id: { type: DataTypes.UUID, allowNull: true },
  fecha_entrada: { type: DataTypes.DATEONLY, allowNull: false },
  fecha_salida: { type: DataTypes.DATEONLY, allowNull: false },
  estado: {
    type: DataTypes.ENUM('pendiente', 'confirmada', 'pagada', 'cancelada', 'check-out'),
    defaultValue: 'pendiente'
  },
  total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  observaciones: { type: DataTypes.TEXT }
});

module.exports = Reserva;
