// Importa el decorador Module desde NestJS, que se usa para definir un módulo
import { Module } from '@nestjs/common';

// Importa el controlador que maneja las rutas relacionadas con la registraduría en desarrollo
import { RegistraduriadesarrolloController } from './registraduriadesarrollo.controller';

// Importa el servicio que contiene la lógica de negocio asociada a este módulo
import { RegistraduriadesarrolloService } from './registraduriadesarrollo.service';

// Decorador que define un módulo de NestJS
@Module({
  // Define qué controladores pertenecen a este módulo
  controllers: [RegistraduriadesarrolloController],

  // Define los proveedores (services, helpers, etc.) que serán instanciados y disponibles dentro del módulo
  providers: [RegistraduriadesarrolloService],
})
// Exporta la clase del módulo para que pueda ser importada en el módulo principal (AppModule u otro)
export class RegistraduriadesarrolloModule {}

