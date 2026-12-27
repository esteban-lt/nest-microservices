import { Test } from '@nestjs/testing';
import { INestMicroservice } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  MicroserviceOptions,
  Transport,
} from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { AppModule } from './../src/app.module.js';

describe('Orders microservice (e2e)', () => {
  const options = { host: '127.0.0.1', port: 3992 };
  let app: INestMicroservice;
  let client: ClientProxy;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestMicroservice<MicroserviceOptions>({
      transport: Transport.TCP,
      options,
    });
    await app.listen();

    client = ClientProxyFactory.create({ transport: Transport.TCP, options });
  });

  afterAll(async () => {
    await client?.close();
    await app?.close();
  });

  it('findOneOrder returns a 404 error when the order does not exist', async () => {
    const id = '00000000-0000-4000-8000-000000000000';

    await expect(
      firstValueFrom(client.send('findOneOrder', { id })),
    ).rejects.toMatchObject({ status: 404, message: 'order not found' });
  });
});
