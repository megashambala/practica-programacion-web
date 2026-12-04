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
    findByEmail(email: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOne", {}, User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
