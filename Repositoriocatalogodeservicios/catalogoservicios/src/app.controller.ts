// Importa los decoradores necesarios de NestJS para crear controladores y rutas HTTP
import { Controller, Get } from '@nestjs/common';

// Importa el servicio que provee la lógica para esta ruta
import { AppService } from './app.service';

@Controller() // Define que esta clase es un controlador para la ruta raíz ("/")
export class AppController {
  // Inyecta el servicio AppService para usar sus métodos
  constructor(private readonly appService: AppService) {}

  // Define un endpoint GET en la ruta raíz ("/")
  @Get()
  getHello(): string {
    // Llama al método getHello del servicio y retorna su resultado como respuesta
    return this.appService.getHello();
  }
}

