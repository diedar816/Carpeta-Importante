import { ApiProperty } from '@nestjs/swagger';
import { ActuacionDto } from './actuacion.dto';

export class DatosAsignacionDto {
  @ApiProperty()
  entidadInvestigadorOT: string;

  @ApiProperty()
  BD: string;

  @ApiProperty()
  Dependencia: string;

  @ApiProperty()
  Seccion: string;

  @ApiProperty()
  nombreGrupoAC: string;

  @ApiProperty()
  identificacionInvestigadorOT: string;

  @ApiProperty()
  nombresInvestigadorOT: string;

  @ApiProperty()
  id_asignacion: string;

  @ApiProperty()
  numeroOT: string;

  @ApiProperty()
  fechaAsignacionOT: string;

  @ApiProperty()
  termino_OT: string;

  @ApiProperty({ name: 'fechaMaxima:OT' })
  fechaMaxima_OT: string;

  @ApiProperty({ nullable: true })
  fechaCierreOT: string;

  @ApiProperty({ nullable: true })
  tipo_cierre: string;

  @ApiProperty()
  proceso: string;

  @ApiProperty()
  delito: string;

  @ApiProperty({ type: Object })
  actuaciones: Record<string, ActuacionDto>;
}