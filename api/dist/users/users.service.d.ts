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
    findLocations(): import("mongoose").Query<Omit<import("mongoose").Document<unknown, {}, import("mongoose").NarrowProjectedPaths<Pick<User, "username" | "latitude" | "longitude">, import("mongoose").DefiningProjectionKeys<{
        readonly _id: 0;
        readonly username: 1;
        readonly latitude: 1;
        readonly longitude: 1;
    }>>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").NarrowProjectedPaths<Pick<User, "username" | "latitude" | "longitude">, import("mongoose").DefiningProjectionKeys<{
        readonly _id: 0;
        readonly username: 1;
        readonly latitude: 1;
        readonly longitude: 1;
    }>> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, "_id">[], import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, import("mongoose").NarrowProjectedPaths<Pick<User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "username" | "latitude" | "longitude" | "_id">, import("mongoose").DefiningProjectionKeys<{
        readonly _id: 0;
        readonly username: 1;
        readonly latitude: 1;
        readonly longitude: 1;
    }>>>;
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
