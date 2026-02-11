import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CargaDatosDto {
  @ApiProperty({ example: '80134280', description: 'Número de cédula' })
  @IsString()
  cedula: string;

  @ApiProperty({ example: '99105223', description: 'Número de asignación' })
  @IsString()
  asig: string;
}
