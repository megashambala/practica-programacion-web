import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'test_20147@test.com' })
  email: string;

  @ApiProperty({ example: 'secreto123' })
  password: string;
}
