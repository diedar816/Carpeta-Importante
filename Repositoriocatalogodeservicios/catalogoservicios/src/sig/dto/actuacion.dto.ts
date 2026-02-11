import { ApiProperty } from '@nestjs/swagger';

export class ActuacionDto {
  @ApiProperty({ example: '992017119', description: 'Número de la actuación' })
  numeroActuacion: string;

  @ApiProperty({ example: 'PRACTICADA EFECTIVA', description: 'Efectividad de la actuación' })
  efectividad: string;

  @ApiProperty({ example: '330', description: 'Código de la actuación' })
  cod_actuacion: string;

  @ApiProperty({ example: 'ANÁLISIS DE EVIDENCIA COMPORTAMENTAL', description: 'Nombre de la actuación' })
  nombreActuacion: string;

  @ApiProperty({ example: '30', description: 'Término de la actuación' })
  terminoActuacion: string;
}