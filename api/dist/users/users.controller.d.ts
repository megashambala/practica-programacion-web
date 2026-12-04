import { UsersService } from './users.service';
import { RegisterUserDto } from './dto/register-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(dto: RegisterUserDto): Promise<{
        username: string;
        email: string;
        latitude: number;
        longitude: number;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
    locations(): import("mongoose").Query<Omit<import("mongoose").Document<unknown, {}, import("mongoose").NarrowProjectedPaths<Pick<import("./schemas/user.schema").User, "username" | "latitude" | "longitude">, import("mongoose").DefiningProjectionKeys<{
        readonly _id: 0;
        readonly username: 1;
        readonly latitude: 1;
        readonly longitude: 1;
    }>>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").NarrowProjectedPaths<Pick<import("./schemas/user.schema").User, "username" | "latitude" | "longitude">, import("mongoose").DefiningProjectionKeys<{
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
    }, "_id">[], import("mongoose").Document<unknown, {}, import("./schemas/user.schema").User, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/user.schema").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("./schemas/user.schema").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, import("mongoose").NarrowProjectedPaths<Pick<import("./schemas/user.schema").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "username" | "latitude" | "longitude" | "_id">, import("mongoose").DefiningProjectionKeys<{
        readonly _id: 0;
        readonly username: 1;
        readonly latitude: 1;
        readonly longitude: 1;
    }>>>;
}
