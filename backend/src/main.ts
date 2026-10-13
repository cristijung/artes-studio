import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // habilita o CORS para permitir requisições do frontend --> Next.js
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();