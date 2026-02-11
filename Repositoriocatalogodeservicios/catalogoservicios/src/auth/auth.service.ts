import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt.strategy';

export interface User {
  id: string;
  username: string;
  displayName?: string;
  email?: string;
  department?: string;
  groups?: string[];
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    username: string;
    displayName?: string;
    email?: string;
  };
}

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  generateToken(user: User): LoginResponse {
    const payload: JwtPayload = {
      sub: user.id,
      username: user.username,
      displayName: user.displayName,
      email: user.email,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        email: user.email,
      },
    };
  }
}
