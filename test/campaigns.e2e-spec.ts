import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/main';

describe('Campañas por HTTP', () => {
  let app: INestApplication;
  const promo = {
    campaignName: 'Promo Cyber Monday',
    sellerId: 98421,
    amount: 150000,
    currency: 'CLP',
    status: 'ACTIVE',
    expirationDate: new Date(Date.now() + 86400000).toISOString(),
    description: 'Descuentos de Cyber Monday',
  };

  beforeAll(async () => {
    if (process.env.NODE_ENV !== 'test') throw new Error('Se requiere NODE_ENV=test');
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => { await app?.close(); });

  it('crea, lista, consulta, modifica, reemplaza y elimina una campaña', async () => {
    const api = request(app.getHttpServer());
    const { body } = await api.post('/campaigns').send(promo).expect(201);
    expect(body).toEqual({ ...promo, id: expect.any(Number), createdAt: expect.any(String) });
    const path = `/campaigns/${body.id}`;
    await api.get('/campaigns').expect(200, [body]);
    await api.get(path).expect(200, body);
    const changes = { amount: 180000, status: 'INACTIVE' };
    await api.patch(path).send(changes).expect(200, { ...body, ...changes });
    await api.get(path).expect(200, { ...body, ...changes });
    await api.put(path).send(changes).expect(400);
    const { description, ...replacement } = promo;
    await api.put(path).send(replacement).expect(200, { ...body, description: null });
    await api.patch(path).send({}).expect(400);
    await api.patch(path).send({ amount: null }).expect(400);
    await api.patch(path).send({ createdAt: body.createdAt }).expect(400);
    await api.delete(path).expect(204);
    await api.get(path).expect(404);
    await api.patch(path).send(changes).expect(404);
    await api.put(path).send(promo).expect(404);
    await api.delete(path).expect(404);
    await api.get('/campaigns').expect(200, []);
  });

  it.each([
    { id: 1 }, { campaignName: '  ' }, { sellerId: '98421' }, { amount: -1 },
    { currency: 'BAD' }, { moneda: 'CLP' }, { status: 'INVALID' }, { createdAt: promo.expirationDate },
    { expiration_date: promo.expirationDate }, { expirationDate: '2027-02-30T12:00:00Z' },
    { expirationDate: '2000-01-01T12:00:00Z' }, { expirationDate: '2027-06-10 14:30:00' },
  ])('rechaza campos inválidos %j', async changes => {
    await request(app.getHttpServer()).post('/campaigns').send({ ...promo, ...changes }).expect(400);
  });

  it.each(['abc', '0', '-1', '1.5'])('rechaza el id %s', async id => {
    await request(app.getHttpServer()).get(`/campaigns/${id}`).expect(400);
  });
});
