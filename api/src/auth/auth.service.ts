import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const { email, password } = dto ?? {};
    if (!email || !password) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }

    const user = await this.usersService.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }

    const payload = { sub: user._id.toString(), email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: user.username,
    };
  }
}
