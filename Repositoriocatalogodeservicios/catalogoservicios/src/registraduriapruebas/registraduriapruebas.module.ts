// Importa el decorador @Module desde NestJS para definir un módulo
import { Module } from '@nestjs/common';

// Importa el controlador que maneja las rutas del módulo de registraduría en entorno de pruebas
import { RegistraduriapruebasController } from './registraduriapruebas.controller';

// Importa el servicio que contiene la lógica de negocio para este módulo
import { RegistraduriapruebasService } from './registraduriapruebas.service';

// Define un módulo de NestJS usando el decorador @Module
@Module({
  // Lista de controladores que forman parte de este módulo
  controllers: [RegistraduriapruebasController],

  // Lista de proveedores (services, etc.) que estarán disponibles dentro de este módulo
  providers: [RegistraduriapruebasService],
})
// Exporta la clase del módulo para que pueda ser importado en otros módulos como AppModule
export class RegistraduriapruebasModule {}


