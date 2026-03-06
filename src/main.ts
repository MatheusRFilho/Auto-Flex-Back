import 'reflect-metadata';
import 'dotenv/config';
import { AppDataSource } from './infrastructure/database/data-source';
import { buildApp } from './infrastructure/http/app';

const PORT = Number(process.env.PORT ?? 3000);
const HOST = '0.0.0.0';

async function bootstrap(): Promise<void> {
  await AppDataSource.initialize();

  const app = buildApp(AppDataSource);

  await app.listen({ port: PORT, host: HOST });
  console.log(`Server running at http://${HOST}:${PORT}`);
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
