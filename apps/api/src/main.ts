import 'reflect-metadata';
import { readApiConfig } from '@memoryclutch/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

export async function createApi() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  return app;
}

async function bootstrap(): Promise<void> {
  const { port } = readApiConfig(process.env);
  const app = await createApi();
  app.enableShutdownHooks();

  try {
    await app.listen(port, '127.0.0.1');
  } catch (error) {
    await app.close();
    throw error;
  }
}

if (require.main === module) {
  void bootstrap().catch((error: unknown) => {
    console.error(
      error instanceof Error ? error.message : 'API startup failed',
    );
    process.exitCode = 1;
  });
}
