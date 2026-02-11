// Importa el decorador Injectable para definir un servicio inyectable en NestJS
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  // Método que retorna un saludo simple como string
  getHello(): string {
    return 'Hello World!';
  }
}
