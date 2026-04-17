const { Cabana } = require('../models');

exports.list = async (req, res) => {
  try {
    const cabanas = await Cabana.findAll({ where: { activa: true } });
    res.json(cabanas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const cabana = await Cabana.create(req.body);
    res.status(201).json(cabana);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await Cabana.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ error: 'Cabaña no encontrada' });
    res.json({ msg: 'Cabaña actualizada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const cabana = await Cabana.findByPk(req.params.id);
    if (!cabana) return res.status(404).json({ error: 'Cabaña no encontrada' });
    res.json(cabana);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
