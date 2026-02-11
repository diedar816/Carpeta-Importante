import { ApiProperty } from '@nestjs/swagger';
import { DatosAsignacionDto } from './datos-asignacion.dto';

export class RespuestaSigDto {
  @ApiProperty({ type: DatosAsignacionDto })
  prueba: DatosAsignacionDto;
}