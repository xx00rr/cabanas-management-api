// Script de seed para poblar la base con datos iniciales.
// Uso: node scripts/seed.js
require('dotenv').config();
const { sequelize, Usuario, Cabana, Cliente } = require('../src/models');

async function seed() {
  try {
    await sequelize.sync({ alter: true });

    const [admin] = await Usuario.findOrCreate({
      where: { email: 'admin@cabanas.com' },
      defaults: {
        nombre: 'Administrador',
        email: 'admin@cabanas.com',
        contraseña: 'admin123',
        rol: 'administrador'
      }
    });

    const cabañas = [
      { nombre: 'Cabaña El Roble', descripcion: 'Vista al bosque', precio_noche: 120, capacidad: 4, ubicacion: 'Zona Norte' },
      { nombre: 'Cabaña El Lago', descripcion: 'Junto al lago', precio_noche: 180, capacidad: 6, ubicacion: 'Zona Lago' },
      { nombre: 'Cabaña Familiar', descripcion: 'Ideal para familias', precio_noche: 220, capacidad: 8, ubicacion: 'Zona Central' }
    ];

    for (const c of cabañas) {
      await Cabana.findOrCreate({ where: { nombre: c.nombre }, defaults: c });
    }

    const [cliente] = await Cliente.findOrCreate({
      where: { email: 'cliente@demo.com' },
      defaults: {
        nombre: 'Cliente Demo',
        email: 'cliente@demo.com',
        telefono: '+521234567890',
        documento: 'DOC-DEMO-001'
      }
    });

    console.log('Seed completado:');
    console.log(' - Admin:', admin.email);
    console.log(' - Cliente demo:', cliente.email);
    console.log(' - Cabañas sembradas');
    process.exit(0);
  } catch (err) {
    console.error('Error en seed:', err);
    process.exit(1);
  }
}

seed();
