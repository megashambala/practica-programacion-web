import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Car } from './schemas/car.schema';
import { CarDto } from './dto/car.dto';

@Injectable()
export class CarsService {
  constructor(@InjectModel(Car.name) private carModel: Model<Car>) {}

  private pickFields(dto: CarDto) {
    const { name, price, km, category, description, image, idUser } =
      dto ?? ({} as CarDto);
    return { name, price, km, category, description, image, idUser };
  }

  private async findOrFail(id: string) {
    const car = isValidObjectId(id) ? await this.carModel.findById(id) : null;
    if (!car) {
      throw new NotFoundException('Coche no encontrado');
    }
    return car;
  }

  findAll() {
    return this.carModel.find();
  }

  findOne(id: string) {
    return this.findOrFail(id);
  }

  create(dto: CarDto) {
    const data = this.pickFields(dto);
    if (
      !data.name ||
      typeof data.price !== 'number' ||
      typeof data.km !== 'number' ||
      !data.category ||
      !data.idUser
    ) {
      throw new BadRequestException(
        'name, price, km, category e idUser son obligatorios',
      );
    }
    return this.carModel.create(data);
  }

  async update(id: string, dto: CarDto) {
    const car = await this.findOrFail(id);
    car.set(this.pickFields(dto));
    return car.save();
  }

  async remove(id: string) {
    const car = await this.findOrFail(id);
    await car.deleteOne();
    return car;
  }

  async buy(id: string) {
    const car = await this.findOrFail(id);
    if (car.state === 'Comprado') {
      throw new ConflictException('El coche ya está comprado');
    }
    car.state = 'Comprado';
    return car.save();
  }
}
