import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Payments API', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('reports health', async () => {
    await request(app.getHttpServer()).get('/health').expect(200).expect({ status: 'ok' });
  });

  it('creates, lists, and fetches a payment', async () => {
    const created = await request(app.getHttpServer())
      .post('/payments')
      .send({ customerId: 'cust-100', merchantId: 'merchant-1', amount: 400, currency: 'GBP', instalments: 4 })
      .expect(201);

    expect(created.body.status).toBe('APPROVED');
    expect(created.body.instalmentSchedule).toHaveLength(4);

    const list = await request(app.getHttpServer()).get('/payments').expect(200);
    expect(list.body).toHaveLength(1);

    const fetched = await request(app.getHttpServer()).get(`/payments/${created.body.id}`).expect(200);
    expect(fetched.body.id).toBe(created.body.id);
  });
});
