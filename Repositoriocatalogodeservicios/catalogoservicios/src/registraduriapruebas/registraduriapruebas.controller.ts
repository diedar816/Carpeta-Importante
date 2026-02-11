// Importación de decoradores y utilidades necesarias desde NestJS
import { Controller, Post, Body } from '@nestjs/common';

// Importación del servicio que contiene la lógica de negocio para este controlador
import { RegistraduriapruebasService } from './registraduriapruebas.service';

// Importación del DTO que define la forma y validaciones del cuerpo (body) de la solicitud
import { RegistraduriapruebasDto } from './dto/registraduriapruebas.dto';

// Decoradores de Swagger para generar documentación automática de la API
import { ApiTags, ApiOperation } from '@nestjs/swagger';

// Decorador de Swagger que agrupa y documenta este controlador bajo una etiqueta específica
@ApiTags('REGISTRADURIA / PRUEBAS (https://busqa.fiscalia.col:7083/fgnanirestapi/v1/ani2/consulta)')

// Definición del controlador de NestJS con la ruta base 'registraduriapruebas'
@Controller('registraduriapruebas')
export class RegistraduriapruebasController {
  // Inyección del servicio dentro del controlador mediante el constructor
  constructor(private readonly service: RegistraduriapruebasService) {}

  // Ruta tipo POST: /registraduriapruebas/consulta
  // Este método recibe datos en el cuerpo de la solicitud con la forma definida por el DTO
  @Post('consulta')
  async consultar(@Body() data: RegistraduriapruebasDto) {
    // Llama al método del servicio que realiza la lógica de consulta con los datos recibidos
    return await this.service.consultarCedulas(data);
  }
}
