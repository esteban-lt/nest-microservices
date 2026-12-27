import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { of } from 'rxjs';
import { AppModule } from './../src/app.module.js';
import { ORDERS_SERVICE } from './../src/config/services.js';

describe('Orders (e2e)', () => {
  const ordersClient = { send: vi.fn(), close: vi.fn() };
  let app: INestApplication<App>;

  beforeEach(async () => {
    vi.resetAllMocks();

    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(ORDERS_SERVICE)
      .useValue(ordersClient)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /orders forwards a valid order', async () => {
    const order = { totalAmount: 10, totalItems: 1 };
    ordersClient.send.mockReturnValue(of({ id: '1', ...order }));

    await request(app.getHttpServer()).post('/orders').send(order).expect(201);

    expect(ordersClient.send).toHaveBeenCalledWith('createOrder', order);
  });

  it.each([
    { totalAmount: 10, totalItems: 1.5 },
    { totalAmount: 10, totalItems: 1, paid: true },
    { totalAmount: 10, totalItems: 1, status: 'DELIVERED' },
  ])('POST /orders rejects %o', async (order) => {
    await request(app.getHttpServer()).post('/orders').send(order).expect(400);

    expect(ordersClient.send).not.toHaveBeenCalled();
  });
});
