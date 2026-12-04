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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CarDto {
    name;
    price;
    km;
    category;
    description;
    image;
    idUser;
}
exports.CarDto = CarDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Toyota Celica' }),
    __metadata("design:type", String)
], CarDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 8500 }),
    __metadata("design:type", Number)
], CarDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 145000 }),
    __metadata("design:type", Number)
], CarDto.prototype, "km", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Segunda mano' }),
    __metadata("design:type", String)
], CarDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Clásico japonés en buen estado' }),
    __metadata("design:type", String)
], CarDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'img/celica.jpg' }),
    __metadata("design:type", String)
], CarDto.prototype, "image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'test_20147' }),
    __metadata("design:type", String)
], CarDto.prototype, "idUser", void 0);
//# sourceMappingURL=car.dto.js.map