import { CarsService } from './cars.service';
import { CarDto } from './dto/car.dto';
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    create(dto: CarDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    buy(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: CarDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
