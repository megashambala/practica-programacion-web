import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from './users.service';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  @HttpCode(201)
  register(@Body() dto: RegisterUserDto) {
    return this.usersService.register(dto);
  }

  @Get('locations')
  @UseGuards(JwtAuthGuard)
  locations() {
    return this.usersService.findLocations();
  }
}
