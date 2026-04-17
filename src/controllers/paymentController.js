const { Pago, Reserva } = require('../models');

exports.create = async (req, res) => {
  try {
    const { reserva_id, monto, metodo } = req.body;
    const pago = await Pago.create({
      reserva_id,
      monto,
      metodo,
      estado: 'completado',
      referencia: req.body.referencia || null
    });
    await Reserva.update({ estado: 'pagada' }, { where: { id: reserva_id } });
    res.status(201).json(pago);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const pagos = await Pago.findAll({ include: [Reserva] });
    res.json(pagos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
