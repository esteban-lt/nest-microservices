import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Logger, ValidationPipe } from '@nestjs/common';
import { env } from './config/env.js';
import { GlobalRpcExceptionFilter } from './common/exceptions/global-rpc-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Main');

  app.setGlobalPrefix('/api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    })
  );

  app.useGlobalFilters(new GlobalRpcExceptionFilter());

  await app.listen(env.port);
  logger.log(`Client Gateway running on port ${env.port}`)
}
await bootstrap();
