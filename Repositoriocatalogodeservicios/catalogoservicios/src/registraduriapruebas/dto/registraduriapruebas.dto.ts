import { IsString, IsArray, ArrayNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO (Data Transfer Object) utilizado para enviar datos al servicio de pruebas de la Registraduría.
 * Incluye validaciones para asegurar que los datos recibidos sean correctos.
 */
export class RegistraduriapruebasDto {
  
  /**
   * Token de autenticación para acceder al servicio externo de pruebas.
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({
    description: 'Token de autenticación para acceder al servicio externo de pruebas',
    example: 'tokenDePruebas123',
  })
  @IsString({ message: 'El token debe ser una cadena de texto' })
  token: string;

  /**
   * Arreglo de cédulas que se desean consultar en el entorno de pruebas.
   * - Debe ser un arreglo de cadenas.
   * - No puede estar vacío.
   */
  @ApiProperty({
    description: 'Arreglo de cédulas que se desean consultar en el entorno de pruebas',
    example: ['1234567890', '9876543210'],
    type: [String],
  })
  @IsArray({ message: 'Las cédulas deben estar en un arreglo' })
  @ArrayNotEmpty({ message: 'El arreglo de cédulas no puede estar vacío' })
  cedulas: string[];
}



