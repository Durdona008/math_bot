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
exports.BotSchema = exports.Bot = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var Bot = /** @class */ (function () {
    function Bot() {
    }
    __decorate([
        (0, mongoose_1.Prop)({ required: true, unique: true }),
        __metadata("design:type", Number)
    ], Bot.prototype, "chatId", void 0);
    __decorate([
        (0, mongoose_1.Prop)(),
        __metadata("design:type", String)
    ], Bot.prototype, "name", void 0);
    __decorate([
        (0, mongoose_1.Prop)(),
        __metadata("design:type", String)
    ], Bot.prototype, "phone", void 0);
    __decorate([
        (0, mongoose_1.Prop)({ default: false }),
        __metadata("design:type", Boolean)
    ], Bot.prototype, "quizActive", void 0);
    __decorate([
        (0, mongoose_1.Prop)({ default: 0 }),
        __metadata("design:type", Number)
    ], Bot.prototype, "currentQuestion", void 0);
    __decorate([
        (0, mongoose_1.Prop)({ default: 0 }),
        __metadata("design:type", Number)
    ], Bot.prototype, "correctAnswers", void 0);
    __decorate([
        (0, mongoose_1.Prop)({ default: null }),
        __metadata("design:type", Number)
    ], Bot.prototype, "currentAnswer", void 0);
    Bot = __decorate([
        (0, mongoose_1.Schema)()
    ], Bot);
    return Bot;
}());
exports.Bot = Bot;
exports.BotSchema = mongoose_1.SchemaFactory.createForClass(Bot);
