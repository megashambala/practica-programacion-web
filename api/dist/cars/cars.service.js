"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const car_schema_1 = require("./schemas/car.schema");
let CarsService = class CarsService {
    carModel;
    constructor(carModel) {
        this.carModel = carModel;
    }
    pickFields(dto) {
        const { name, price, km, category, description, image, idUser } = dto ?? {};
        return { name, price, km, category, description, image, idUser };
    }
    async findOrFail(id) {
        const car = (0, mongoose_2.isValidObjectId)(id) ? await this.carModel.findById(id) : null;
        if (!car) {
            throw new common_1.NotFoundException('Coche no encontrado');
        }
        return car;
    }
    findAll() {
        return this.carModel.find();
    }
    findOne(id) {
        return this.findOrFail(id);
    }
    create(dto) {
        const data = this.pickFields(dto);
        if (!data.name ||
            typeof data.price !== 'number' ||
            typeof data.km !== 'number' ||
            !data.category ||
            !data.idUser) {
            throw new common_1.BadRequestException('name, price, km, category e idUser son obligatorios');
        }
        return this.carModel.create(data);
    }
    async update(id, dto) {
        const car = await this.findOrFail(id);
        car.set(this.pickFields(dto));
        return car.save();
    }
    async remove(id) {
        const car = await this.findOrFail(id);
        await car.deleteOne();
        return car;
    }
    async buy(id) {
        const car = await this.findOrFail(id);
        if (car.state === 'Comprado') {
            throw new common_1.ConflictException('El coche ya está comprado');
        }
        car.state = 'Comprado';
        return car.save();
    }
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(car_schema_1.Car.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CarsService);
//# sourceMappingURL=cars.service.js.map