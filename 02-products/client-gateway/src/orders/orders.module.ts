import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ORDERS_SERVICE } from '../config/services.js';
import { env } from '../config/env.js';

@Module({
  controllers: [OrdersController],
  imports: [
    ClientsModule.register([
      {
        name: ORDERS_SERVICE,
        transport: Transport.TCP,
        options: {
          host: env.ordersMicroserviceHost,
          port: env.ordersMicroservicePort,
        },
      },
    ]),
  ],
})
export class OrdersModule {}
