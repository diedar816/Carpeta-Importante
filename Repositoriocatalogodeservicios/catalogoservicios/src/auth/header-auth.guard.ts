import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class HeaderAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request: Request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      throw new UnauthorizedException('No se recibió el header Authorization');
    }

    if (!authHeader.startsWith('Basic ') && !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Formato de autorización no válido');
    }

    return true;
  }
}
