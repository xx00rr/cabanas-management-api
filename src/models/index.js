const sequelize = require('../../config/db');
const Usuario = require('./Usuario');
const Cabana = require('./Cabana');
const Cliente = require('./Cliente');
const Reserva = require('./Reserva');
const Pago = require('./Pago');

// Asociaciones
Cabana.hasMany(Reserva, { foreignKey: 'cabana_id' });
Reserva.belongsTo(Cabana, { foreignKey: 'cabana_id' });

Usuario.hasMany(Reserva, { foreignKey: 'usuario_id' });
Reserva.belongsTo(Usuario, { foreignKey: 'usuario_id' });

Cliente.hasMany(Reserva, { foreignKey: 'cliente_id' });
Reserva.belongsTo(Cliente, { foreignKey: 'cliente_id' });

Reserva.hasMany(Pago, { foreignKey: 'reserva_id' });
Pago.belongsTo(Reserva, { foreignKey: 'reserva_id' });

module.exports = {
  sequelize,
  Usuario,
  Cabana,
  Cliente,
  Reserva,
  Pago
};
