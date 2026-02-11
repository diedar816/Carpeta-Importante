import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    description: 'Nombre de usuario para autenticación LDAP',
    example: 'usuario.prueba',
  })
  @IsNotEmpty()
  @IsString()
  username: string;

  @ApiProperty({
    description: 'Contraseña para autenticación LDAP',
    example: 'password123',
  })
  @IsNotEmpty()
  @IsString()
  password: string;
}
