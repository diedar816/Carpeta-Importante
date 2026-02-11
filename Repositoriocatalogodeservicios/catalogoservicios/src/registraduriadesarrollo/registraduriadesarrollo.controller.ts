// Importación de decoradores y utilidades desde el núcleo de NestJS
import { Controller, Post, Body } from '@nestjs/common';

// Importación del servicio que contiene la lógica de negocio
import { RegistraduriadesarrolloService } from './registraduriadesarrollo.service';

// Importación del DTO que define la estructura esperada del cuerpo de la solicitud
import { RegistraduriadesarrolloDto } from './dto/registraduriadesarrollo.dto';

// Decoradores de Swagger para documentación automática de la API
import { ApiTags, ApiOperation } from '@nestjs/swagger';

// Etiqueta usada por Swagger para organizar y documentar el endpoint
@ApiTags('REGISTRADURIA / DESARROLLO (https://busdev.fiscalia.col:7083/fgnanirestapi/v1/ani2/consulta)')

// Controlador de NestJS para manejar las rutas relacionadas con 'registraduriadesarrollo'
@Controller('registraduriadesarrollo')
export class RegistraduriadesarrolloController {
  // Inyección del servicio en el constructor para utilizar su lógica dentro del controlador
  constructor(private readonly service: RegistraduriadesarrolloService) {}

  // Ruta tipo POST: /registraduriadesarrollo/consulta
  // Recibe un cuerpo (body) de tipo RegistraduriadesarrolloDto y lo pasa al servicio
  @Post('consulta')
  async consultar(@Body() data: RegistraduriadesarrolloDto) {
    // Llama al método del servicio que realiza la lógica de consulta de cédulas
    return await this.service.consultarCedulas(data);
  }
}
