import { HydratedDocument } from 'mongoose';
export type CarDocument = HydratedDocument<Car>;
export declare class Car {
    name: string;
    price: number;
    km: number;
    category: string;
    description: string;
    image: string;
    idUser: string;
    state: string;
}
export declare const CarSchema: import("mongoose").Schema<Car, import("mongoose").Model<Car, any, any, any, any, any, Car & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Car, import("mongoose").Document<unknown, {}, Car, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    price?: import("mongoose").SchemaDefinitionProperty<number, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    km?: import("mongoose").SchemaDefinitionProperty<number, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    image?: import("mongoose").SchemaDefinitionProperty<string, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    idUser?: import("mongoose").SchemaDefinitionProperty<string, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    state?: import("mongoose").SchemaDefinitionProperty<string, Car, import("mongoose").Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Car>;
