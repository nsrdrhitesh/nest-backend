import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe, ClassSerializerInterceptor, BadRequestException } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { mkdir } from 'fs/promises';
import { json, urlencoded } from 'express';


async function bootstrap() {
  // const app = await NestFactory.create(AppModule);
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ extended: true, limit: '50mb' }));
  
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });
  const uploadsDir = join(process.cwd(), 'uploads', 'blogs');
  await mkdir(uploadsDir, { recursive: true }).catch(err => console.log('Uploads dir exists or created'));

  // Enable CORS
  app.enableCors();
  
  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      stopAtFirstError: false, // collect ALL errors
      exceptionFactory: (validationErrors: ValidationError[] = []) => {
        const errors: Record<string, string[]> = {};

        const flattenErrors = (errs: ValidationError[], parent = '') => {
          errs.forEach((err) => {
            const property = parent ? `${parent}.${err.property}` : err.property;

            if (err.constraints) {
              errors[property] = Object.values(err.constraints);
            }

            if (err.children && err.children.length) {
              flattenErrors(err.children, property);
            }
          });
        };

        flattenErrors(validationErrors);

        return new BadRequestException({
          success: false,
          message: errors,                 // ← now an object { "account_url": ["msg1", "msg2"] }
          error: 'Bad Request',
          statusCode: 400,
          timestamp: new Date().toISOString(),
          path: '/v1/domain-social-accounts',
        });
      },
    }),
  );
  
  // Global prefix
  app.setGlobalPrefix('api');

  // Global serializer
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Staff Management API')
    .setDescription('API for managing staff members')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  
  const port = process.env.PORT || 3002;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}/api`);
}
bootstrap();