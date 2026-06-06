import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(
  Strategy,
  'jwt',
) {
 constructor() {
  console.log('JWT STRATEGY LOADED');

  console.log(
    'JWT_SECRET VERIFY:',
    process.env.JWT_SECRET,
  );

  super({
    jwtFromRequest:
      ExtractJwt.fromAuthHeaderAsBearerToken(),

    ignoreExpiration: false,

    secretOrKey:
      process.env.JWT_SECRET ||
      'super-secret-key',
  });
}

  async validate(payload: any) {
    console.log('JWT PAYLOAD =>', payload);
    return payload;
  }
}