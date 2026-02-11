import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-member-access
const Strategy = require('passport-ldapauth').Strategy;
import { ConfigService } from '@nestjs/config';

@Injectable()
export class LdapStrategy extends PassportStrategy(Strategy, 'ldap') {
  constructor(private configService: ConfigService) {
    super({
      server: {
        url: configService.get<string>('LDAP_URL'),
        bindDN: configService.get<string>('LDAP_USERNAME'),
        bindCredentials: configService.get<string>('LDAP_PASSWORD'),
        searchBase: configService.get<string>('LDAP_BASE_DN'),
        searchFilter: '(sAMAccountName={{username}})',
        reconnect: true,
      },
    } as any);
  }

  validate(user: any): any {
    if (!user) {
      throw new UnauthorizedException('Credenciales LDAP inválidas');
    }

    return {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      id: (user?.sAMAccountName as string) || (user?.uid as string),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      username: (user?.sAMAccountName as string) || (user?.uid as string),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      displayName: (user?.displayName as string) || (user?.cn as string),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      email: user?.mail as string,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      department: user?.department as string,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      groups: (user?.memberOf as string[]) || [],
    };
  }
}
