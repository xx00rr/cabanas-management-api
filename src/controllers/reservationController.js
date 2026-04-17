const { Op } = require('sequelize');
const { Reserva, Cabana } = require('../models');
const { addDays, isBefore, parseISO } = require('date-fns');

// POST /api/reservas
exports.create = async (req, res) => {
  try {
    const { cabana_id, usuario_id, cliente_id, fecha_entrada, fecha_salida, total, observaciones } = req.body;

    // Validar superposición con reservas confirmadas o pagadas
    const conflictos = await Reserva.findAll({
      where: {
        cabana_id,
        estado: ['confirmada', 'pagada'],
        fecha_entrada: { [Op.lte]: fecha_salida },
        fecha_salida: { [Op.gte]: fecha_entrada }
      }
    });
    if (conflictos.length > 0) {
      return res.status(409).json({
        error: 'La cabaña ya está reservada en parte o en total para esas fechas'
      });
    }

    const reserva = await Reserva.create({
      cabana_id,
      usuario_id,
      cliente_id,
      fecha_entrada,
      fecha_salida,
      total,
      observaciones
    });
    res.status(201).json(reserva);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /api/reservas/availability?cabana_id=X&start=YYYY-MM-DD&end=YYYY-MM-DD
exports.availability = async (req, res) => {
  try {
    const { cabana_id, start, end } = req.query;
    const reservas = await Reserva.findAll({
      where: {
        cabana_id,
        estado: ['confirmada', 'pagada'],
        fecha_entrada: { [Op.lte]: end },
        fecha_salida: { [Op.gte]: start }
      }
    });

    const rangeDays = [];
    let cursor = parseISO(start);
    const until = parseISO(end);
    while (isBefore(cursor, until)) {
      rangeDays.push({ date: cursor.toISOString().split('T')[0], reservada: false });
      cursor = addDays(cursor, 1);
    }

    reservas.forEach(r => {
      let d = parseISO(r.fecha_entrada);
      while (isBefore(d, parseISO(r.fecha_salida))) {
        const idx = rangeDays.findIndex(x => x.date === d.toISOString().split('T')[0]);
        if (idx >= 0) rangeDays[idx].reservada = true;
        d = addDays(d, 1);
      }
    });

    res.json({ cabana_id, start, end, dias: rangeDays });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /api/reservas/usuario/:usuarioId
exports.listByUser = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ where: { usuario_id: req.params.usuarioId } });
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/reservas
exports.list = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ include: [Cabana] });
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/reservas/:id
exports.update = async (req, res) => {
  try {
    const [updated] = await Reserva.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json({ msg: 'Reserva actualizada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
