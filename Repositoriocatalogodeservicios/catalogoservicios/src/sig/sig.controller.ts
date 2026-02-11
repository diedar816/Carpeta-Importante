import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
import { SigService } from './sig.service';
import { CargaDatosDto } from './dto/sig.dto';
import { RespuestaSigDto } from './dto/respuesta-sig.dto'; // ✅ Importar el nuevo DTO

@ApiTags('SIG http://10.1.6.60/sistema/webservice/ws_fusion_data_sig.php')
@Controller('sig')
export class SigController {
  constructor(private readonly sigService: SigService) {}

  @Post('cargar')
  @ApiOperation({ summary: 'Enviar datos al servicio SIG vía SOAP' })
  @ApiBody({
    description: 'Datos necesarios para construir el XML SOAP',
    type: CargaDatosDto,
    examples: {
      ejemplo1: {
        summary: 'Ejemplo básico',
        value: {
          cedula: '80134280',
          asig: '99105223'
        }
      }
    }
  })
  @ApiResponse({
    status: 200,
    description: 'Respuesta estructurada del servicio SIG',
    type: RespuestaSigDto, // ✅ Aquí se especifica el tipo de respuesta
  })
  async cargarDatos(@Body() datos: CargaDatosDto): Promise<RespuestaSigDto> {
    return await this.sigService.cargaDatosPersonaAsignacion(datos.cedula, datos.asig);
  }
}