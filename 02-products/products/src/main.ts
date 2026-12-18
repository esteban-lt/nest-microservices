import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { HttpStatus, Logger, ValidationPipe } from '@nestjs/common';
import { env } from './config/env.js';
import { MicroserviceOptions, RpcException, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const logger = new Logger('Main');
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: env.port,
      },
    },
  );
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors) =>
        new RpcException({
          status: HttpStatus.BAD_REQUEST,
          message: errors.flatMap((error) => Object.values(error.constraints ?? {})),
        }),
    })
  );

  app.enableShutdownHooks();

  await app.listen();
  logger.log(`Products Microservice running on port ${env.port}`)
}

await bootstrap();
