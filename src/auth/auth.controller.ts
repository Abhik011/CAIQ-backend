import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

@UseGuards(JwtAuthGuard)
@Get('me')
getProfile(@Req() req: any) {
  console.log('REQ USER =>', req.user);

  return {
    success: true,
    user: req.user,
  };
}

 @Get('test-token')
testToken() {
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MGZhZDUzMC1kZDg1LTQzMDctODNiNS0wNTExNWU0NDEyMjQiLCJuYW1lIjoiQWJoaWpldCBrdWxrYXJuaSIsImVtYWlsIjoiZGVtb0BleGFtcGxlLmNvbSIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTc4MDY4NzczMSwiZXhwIjoxNzgxMjkyNTMxfQ.V04bkFtILhHC6-mHYxhddy373JejgvtLx1qgs8241DQ';

  try {
    return {
      verify:
        this.jwtService.verify(token),
    };
  } catch (e: any) {
    return {
      error: e.message,
    };
  }
}
}