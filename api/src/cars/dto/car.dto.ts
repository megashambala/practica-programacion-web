import { ApiProperty } from '@nestjs/swagger';

export class CarDto {
  @ApiProperty({ example: 'Toyota Celica' })
  name: string;

  @ApiProperty({ example: 8500 })
  price: number;

  @ApiProperty({ example: 145000 })
  km: number;

  @ApiProperty({ example: 'Segunda mano' })
  category: string;

  @ApiProperty({ example: 'Clásico japonés en buen estado' })
  description: string;

  @ApiProperty({ example: 'img/celica.jpg' })
  image: string;

  @ApiProperty({ example: 'test_20147' })
  idUser: string;
}
