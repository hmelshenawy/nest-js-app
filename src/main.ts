import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';


async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new LoggingInterceptor(), new ResponseInterceptor())
  app.useGlobalFilters(new (HttpExceptionFilter))

  const configService = app.get(ConfigService)
  const port = configService.get("PORT")
  console.log("pp", port)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
