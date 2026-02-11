import { Controller, Get, Post, UseGuards, Query, Body } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiOkResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiBody,
  ApiConsumes
} from '@nestjs/swagger';
import { SpoaService } from './spoa.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SpoaDtoNoticia } from './dto/spoa.dto';
import { SpoaResponseDtoNoticia } from './dto/spoa.dto';


@ApiTags('SPOA / PRUEBAS')
@Controller('spoa')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class SpoaController {
  constructor(private readonly spoaService: SpoaService) { }

  @Get()
  @ApiOperation({
    summary: 'Obtener información SPOA',
    description:
      'Obtiene información del sistema SPOA. Requiere autenticación JWT.',
  })
  @ApiResponse({
    status: 200,
    description: 'Información SPOA obtenida exitosamente',
  })
  @ApiResponse({
    status: 401,
    description: 'No autorizado - Token JWT inválido o faltante',
  })
  getSpoaInfo() {
    return {
      message: 'El sistema SPOA está funcionando',
      timestamp: new Date().toISOString(),
    };
  }


  @Post('ConsultaNoticia')
  @ApiOperation({
    summary: 'Consulta información de un caso judicial en SPOA',
    description: 'Consulta información de un caso judicial en SPOA a partir de un número de noticia. <br/>Devuelve los principales datos del caso: etapa, despacho, unidad, seccional, municipio, delito, etc.',
  })
  @ApiResponse({
    status: 201,
    description: 'Información SPOA obtenida exitosamente',
  })
  @ApiOkResponse({
    description: 'Respuesta exitosa con los datos del caso en SPOA',
    type: SpoaResponseDtoNoticia,
  })
  @ApiBody({ type: SpoaDtoNoticia })
  async getDatosSpoa(@Body() dto: SpoaDtoNoticia) {
    return this.spoaService.obtenerDatosSpoa(dto);
  }

  @Post('ConsultaOrden')
  @ApiOperation({
    summary: 'Verifica una orden de trabajo (OT) en SPOA.',
    description: '•	Consulta por número de noticia, número de asignación y cédula del responsable <br/>' +
      '•	Devuelve el número de asignación de la orden (ORTR_NUMERO_ASIGNACION) si existe',
  })
  @ApiBody({ type: SpoaDtoNoticia })
  async getOrdenSpoa(@Body() dto: SpoaDtoNoticia) {
    return this.spoaService.obtenerDatosSpoa(dto);
  }


  @Post('VerifacionOPJ')
  @ApiOperation({
    summary: 'Verificación orden judicial (OPJ) en SPOA',
    description: '•	Consulta por número de noticia, ID de la orden judicial y cédula del responsable. <br/>' +
      '•	Devuelve el identificador de la orden (ORPJ_ID) si existe.',
  })
  @ApiBody({ type: SpoaDtoNoticia })
  async getVerifacionOPJ(@Body() dto: SpoaDtoNoticia) {
    return this.spoaService.obtenerDatosSpoa(dto);
  }


  // @Post('ConsultaConveniosWS_fd')
  // @ApiOperation({ summary: 'Consulta SPOA con parámetros form-data' })
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({ type: SpoaDto })
  // async getDatosSpoa(@Body() dto: SpoaDto) {
  //   return this.spoaService.obtenerDatosSpoa(dto);
  // }







}
