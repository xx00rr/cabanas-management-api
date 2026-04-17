const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const { v4: uuidv4 } = require('uuid');

const Pago = sequelize.define('Pago', {
  id: { type: DataTypes.UUID, defaultValue: uuidv4, primaryKey: true },
  reserva_id: { type: DataTypes.UUID, allowNull: false },
  monto: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  metodo: {
    type: DataTypes.ENUM('efectivo', 'tarjeta', 'transferencia', 'paypal'),
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'completado', 'fallido', 'reembolsado'),
    defaultValue: 'pendiente'
  },
  referencia: { type: DataTypes.STRING }
});

module.exports = Pago;
