const { Usuario } = require('../models');

exports.list = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({ attributes: { exclude: ['contraseña'] } });
    res.json(usuarios);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const { role } = req.body;
    const updated = await Usuario.update({ rol: role }, { where: { id: req.params.id } });
    if (!updated[0]) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ msg: 'Rol actualizado' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
