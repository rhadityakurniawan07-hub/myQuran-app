import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/app.module';
import { createServer } from 'serverless-http';

export default async (req: any, res: any) => {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: process.env.CORS_ORIGIN?.split(',') ?? [] });
  const server = createServer(app.getHttpAdapter().getInstance());
  return new Promise((resolve, reject) => {
    server(req as any, res as any, (err: any) => (err ? reject(err) : resolve()));
  });
};
