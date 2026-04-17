const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const Usuario = sequelize.define('Usuario', {
  id: { type: DataTypes.UUID, defaultValue: uuidv4, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  contraseña: { type: DataTypes.STRING, allowNull: false },
  rol: { type: DataTypes.ENUM('huésped', 'administrador', 'staff'), defaultValue: 'huésped' }
}, {
  hooks: {
    beforeCreate: async (usuario) => {
      if (usuario.contraseña) usuario.contraseña = await bcrypt.hash(usuario.contraseña, 10);
    },
    beforeUpdate: async (usuario) => {
      if (usuario.changed('contraseña')) usuario.contraseña = await bcrypt.hash(usuario.contraseña, 10);
    }
  }
});

module.exports = Usuario;
