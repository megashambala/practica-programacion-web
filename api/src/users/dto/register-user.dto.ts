import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserDto {
  @ApiProperty({ example: 'ekaitz' })
  username: string;

  @ApiProperty({ example: 'ekaitz@ejemplo.com' })
  email: string;

  @ApiProperty({ example: 'secreto123' })
  password: string;

  @ApiProperty({ example: 43.26 })
  latitude: number;

  @ApiProperty({ example: -2.93 })
  longitude: number;
}
