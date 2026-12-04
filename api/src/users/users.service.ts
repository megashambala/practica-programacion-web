import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './schemas/user.schema';
import { RegisterUserDto } from './dto/register-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async register(dto: RegisterUserDto) {
    const { username, email, password, latitude, longitude } = dto ?? {};

    if (
      !username ||
      !email ||
      !password ||
      typeof latitude !== 'number' ||
      typeof longitude !== 'number'
    ) {
      throw new BadRequestException(
        'username, email, password, latitude y longitude son obligatorios',
      );
    }

    const exists = await this.userModel.exists({
      $or: [{ username }, { email }],
    });
    if (exists) {
      throw new ConflictException('El username o el email ya existen');
    }

    const hash = await bcrypt.hash(password, 10);

    try {
      const user = await this.userModel.create({
        username,
        email,
        password: hash,
        latitude,
        longitude,
      });
      const { password: _, ...result } = user.toObject();
      return result;
    } catch (err: any) {
      if (err?.code === 11000) {
        throw new ConflictException('El username o el email ya existen');
      }
      throw err;
    }
  }

  findLocations() {
    return this.userModel.find(
      {},
      { _id: 0, username: 1, latitude: 1, longitude: 1 },
    );
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }
}
