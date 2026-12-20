import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PRODUCTS_SERVICE } from '../config/services.js';
import { env } from '../config/env.js';

@Module({
  controllers: [ProductsController],
  imports: [
    ClientsModule.register([
      { 
        name: PRODUCTS_SERVICE, 
        transport: Transport.TCP,
        options: {
          host: env.productsMicroserviceHost,
          port: env.productsMicroservicePort,
        },
      },
    ]),
  ],
})
export class ProductsModule {}
