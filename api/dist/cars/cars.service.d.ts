import { Model } from 'mongoose';
import { Car } from './schemas/car.schema';
import { CarDto } from './dto/car.dto';
export declare class CarsService {
    private carModel;
    constructor(carModel: Model<Car>);
    private pickFields;
    private findOrFail;
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    create(dto: CarDto): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: CarDto): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    buy(id: string): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
