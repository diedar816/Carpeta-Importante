// Importa el decorador Module para definir un módulo de NestJS
import { Module } from '@nestjs/common';

// Importa el módulo ConfigModule para manejar variables de entorno y configuración global
import { ConfigModule } from '@nestjs/config';

// Importa el controlador y servicio principal de la aplicación
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Importa los módulos funcionales de la aplicación
import { SpoaModule } from './spoa/spoa.module';
import { AuthModule } from './auth/auth.module';
import { SigModule } from './sig/sig.module';
import { RegistraduriapruebasModule } from './registraduriapruebas/registraduriapruebas.module';
import { RegistraduriadesarrolloModule } from './registraduriadesarrollo/registraduriadesarrollo.module';
import { SmsModule } from './sms/sms.module';

@Module({
  // Aquí se importan los módulos necesarios para la aplicación
  imports: [
    // ConfigModule se configura para ser global, de modo que las variables de entorno estén disponibles en toda la app
    ConfigModule.forRoot({ isGlobal: true }),

    // Módulos de funcionalidad específicos para autenticación, gestión SIG, SPOA, Registraduría y SMS
    AuthModule,
    SpoaModule,
    SigModule,
    RegistraduriapruebasModule,
    RegistraduriadesarrolloModule,
    SmsModule,
  ],

  // Controladores que maneja este módulo (en este caso solo el principal)
  controllers: [AppController],

  // Proveedores (servicios) disponibles dentro del módulo
  providers: [AppService],
})
export class AppModule {}
