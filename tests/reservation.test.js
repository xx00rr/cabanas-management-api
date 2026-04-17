const request = require('supertest');
const app = require('../src/app');
const { sequelize, Cabana } = require('../src/models');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Reservation API', () => {
  it('should create a reservation and prevent double booking', async () => {
    const cabana = await Cabana.create({
      nombre: 'Cabaña Test',
      descripcion: 'Test',
      precio_noche: 100,
      capacidad: 4,
      ubicacion: 'Test',
      activa: true
    });

    const res1 = await request(app)
      .post('/api/reservas')
      .send({
        cabana_id: cabana.id,
        fecha_entrada: '2025-12-01',
        fecha_salida: '2025-12-03',
        total: 200,
        estado: 'confirmada'
      });
    expect(res1.status).toBe(201);

    // Confirmamos la reserva para que bloquee nuevas (simulando flujo de negocio)
    const { Reserva } = require('../src/models');
    await Reserva.update({ estado: 'confirmada' }, { where: { id: res1.body.id } });

    const res2 = await request(app)
      .post('/api/reservas')
      .send({
        cabana_id: cabana.id,
        fecha_entrada: '2025-12-02',
        fecha_salida: '2025-12-04',
        total: 200
      });
    expect(res2.status).toBe(409);
  });
});
