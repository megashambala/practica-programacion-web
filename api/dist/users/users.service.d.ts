import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { RegisterUserDto } from './dto/register-user.dto';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<User>);
    register(dto: RegisterUserDto): Promise<{
        username: string;
        email: string;
        latitude: number;
        longitude: number;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
}
