// Importa NestFactory para crear la aplicación NestJS desde el módulo raíz
import { NestFactory } from '@nestjs/core';

// Importa el módulo principal de la aplicación
import { AppModule } from './app.module';

// Importa el Logger de NestJS para registrar mensajes en la consola
import { Logger, ValidationPipe } from '@nestjs/common';

// Importa herramientas para configurar Swagger (documentación API)
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  // Crea la aplicación NestJS usando el módulo raíz AppModule
  const app = await NestFactory.create(AppModule);

  // Crea un logger personalizado para el proceso de arranque
  const logger = new Logger('Bootstrap');

  // Asigna el logger personalizado para que la app use este logger
  app.useLogger(logger);

  // Configuración de Swagger para documentar la API
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Sistema para el inventario de APIs de las FGN') // Título de la documentación
    .setDescription('Documentación del sistema de inventario de APIs de la FGN') // Descripción
    .setVersion('1.0') // Versión de la API
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Ingrese el token JWT', // Explicación para el header Authorization
        in: 'header',
      },
      'JWT-auth', // Nombre de seguridad que se usará en Swagger
    )
    .addBasicAuth(
      {
        type: 'http',
        scheme: 'basic',
        name: 'Basic',
        description: 'Ingrese usuario y contraseña para autenticación básica',
        in: 'header',
      },
      'Basic-auth', // Nombre de seguridad para Swagger
    )
    .build();

  // Crea el documento Swagger basado en la configuración y la app
  const document = SwaggerModule.createDocument(app, swaggerConfig);

  // Configura el endpoint /docs para mostrar la UI de Swagger
  SwaggerModule.setup('docs', app, document, {
    customSiteTitle: 'Sistema para el inventario de APIs de la FGN',
    swaggerOptions: { persistAuthorization: true }, // Mantiene token JWT en la UI después de recargar
  });

  // Obtiene el puerto desde variables de entorno o usa 3000 por defecto
  const port = parseInt(process.env.PORT ?? '', 10) || 3000;

  // Configura un pipe global para validación de datos entrantes
  app.useGlobalPipes(new ValidationPipe());

  // Inicia el servidor escuchando en el puerto configurado
  await app.listen(port);

  // Loguea en consola que el servidor está corriendo y en qué puerto
  logger.log(
    `Server running on port ${port} (PORT env=${process.env.PORT ?? 'undefined'})`,
  );

  // Loguea la URL donde está disponible la documentación Swagger
  logger.log(
    `Swagger Documentacion disponible en http://localhost:${port}/docs`,
  );
}

// Ejecuta la función bootstrap para iniciar la aplicación
void bootstrap();

