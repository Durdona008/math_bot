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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotService = void 0;
var common_1 = require("@nestjs/common");
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var bot_entity_1 = require("./entites/bot.entity");
var TelegramBot = require("node-telegram-bot-api");
var QUESTIONS_PER_ROUND = 10;
var BotService = /** @class */ (function () {
    function BotService(botModel) {
        var _this = this;
        this.botModel = botModel;
        this.teacherId = Number(process.env.TEACHERID);
        this.bot = new TelegramBot(process.env.BOT_TOKEN, {
            polling: true,
        });
        this.bot.setMyCommands([
            { command: '/start', description: "Botdan ro'yxatdan o'tishingiz mumkin" },
            { command: '/amallar', description: 'Bot amallari' },
            { command: '/quiz', description: 'Matematik viktorinani boshlash' },
        ]);
        this.bot.onText(/\/start/, function (msg) { return __awaiter(_this, void 0, void 0, function () {
            var chatId, foundedStudent;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        chatId = msg.chat.id;
                        return [4 /*yield*/, this.botModel.findOne({ chatId: chatId })];
                    case 1:
                        foundedStudent = _b.sent();
                        if (!!foundedStudent) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.botModel.create({ chatId: chatId, name: (_a = msg.from) === null || _a === void 0 ? void 0 : _a.first_name })];
                    case 2:
                        _b.sent();
                        this.bot.sendMessage(chatId, "✅ Siz botdan ro'yxatdan o'tdingiz!\n\n" +
                            '🧮 Matematik viktorinani boshlash uchun /quiz ni bosing.');
                        return [3 /*break*/, 4];
                    case 3:
                        this.bot.sendMessage(chatId, "👋 Xush kelibsiz!\n\n🧮 Matematik viktorina uchun /quiz ni bosing.");
                        _b.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        }); });
        this.bot.onText(/\/amallar/, function (msg) { return __awaiter(_this, void 0, void 0, function () {
            var chatId;
            return __generator(this, function (_a) {
                chatId = msg.chat.id;
                this.bot.sendMessage(chatId, '📋 Amallar', {
                    reply_markup: {
                        keyboard: [
                            [
                                { text: '📞 Kontakt', request_contact: true },
                                { text: '📍 Joylashuv', request_location: true },
                            ],
                            [{ text: '🧮 Viktorina boshlash' }],
                        ],
                        resize_keyboard: true,
                        one_time_keyboard: true,
                    },
                });
                return [2 /*return*/];
            });
        }); });
        this.bot.onText(/\/quiz/, function (msg) { return __awaiter(_this, void 0, void 0, function () {
            var chatId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        chatId = msg.chat.id;
                        return [4 /*yield*/, this.startQuiz(chatId)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        this.bot.on('message', function (msg) { return __awaiter(_this, void 0, void 0, function () {
            var chatId, name, student, studentId, studentId;
            var _a, _b, _c, _d, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        chatId = msg.chat.id;
                        name = (_a = msg.from) === null || _a === void 0 ? void 0 : _a.first_name;
                        if (!(msg.text === '🧮 Viktorina boshlash')) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.startQuiz(chatId)];
                    case 1:
                        _g.sent();
                        return [2 /*return*/];
                    case 2:
                        if (!(msg.text === "🔄 Yana o'ynash")) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.startQuiz(chatId)];
                    case 3:
                        _g.sent();
                        return [2 /*return*/];
                    case 4:
                        if (!(msg.text === '🏠 Bosh menu')) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.showMainMenu(chatId)];
                    case 5:
                        _g.sent();
                        return [2 /*return*/];
                    case 6: return [4 /*yield*/, this.botModel.findOne({ chatId: chatId })];
                    case 7:
                        student = _g.sent();
                        if (!((student === null || student === void 0 ? void 0 : student.quizActive) && msg.text && !msg.text.startsWith('/'))) return [3 /*break*/, 9];
                        return [4 /*yield*/, this.handleQuizAnswer(chatId, msg.text, student)];
                    case 8:
                        _g.sent();
                        return [2 /*return*/];
                    case 9:
                        if (msg.video_note) {
                            this.bot.sendMessage(this.teacherId, "\uD83D\uDC64 ".concat(name));
                            this.bot.sendVideoNote(this.teacherId, msg.video_note.file_id);
                            return [2 /*return*/];
                        }
                        if (msg.voice && msg.reply_to_message) {
                            studentId = Number((_c = (_b = msg.reply_to_message.text) === null || _b === void 0 ? void 0 : _b.split(':')[1]) === null || _c === void 0 ? void 0 : _c.trim());
                            if (!isNaN(studentId)) {
                                this.bot.sendVoice(studentId, msg.voice.file_id);
                            }
                            return [2 /*return*/];
                        }
                        if (msg.voice) {
                            this.bot.sendVoice(this.teacherId, msg.voice.file_id);
                            return [2 /*return*/];
                        }
                        if (msg.audio) {
                            this.bot.sendAudio(this.teacherId, msg.audio.file_id);
                            return [2 /*return*/];
                        }
                        if (msg.location) {
                            this.bot.sendMessage(this.teacherId, "\uD83D\uDCCD ".concat(name));
                            this.bot.sendLocation(this.teacherId, msg.location.latitude, msg.location.longitude);
                            return [2 /*return*/];
                        }
                        if (!msg.contact) return [3 /*break*/, 11];
                        return [4 /*yield*/, this.botModel.findOneAndUpdate({ chatId: chatId }, { phone: msg.contact.phone_number })];
                    case 10:
                        _g.sent();
                        this.bot.sendMessage(this.teacherId, "\uD83D\uDCDE ".concat(name));
                        this.bot.sendContact(this.teacherId, msg.contact.phone_number, name);
                        return [2 /*return*/];
                    case 11:
                        if (chatId !== this.teacherId &&
                            msg.text &&
                            !['/start', '/amallar', '/quiz'].includes(msg.text)) {
                            this.bot.sendMessage(this.teacherId, "chatId: ".concat(chatId, "\nIsmi: ").concat(name, "\n\uD83D\uDCAC ").concat(msg.text));
                            return [2 /*return*/];
                        }
                        if (chatId === this.teacherId &&
                            msg.text &&
                            !['/start', '/amallar', '/quiz'].includes(msg.text) &&
                            msg.reply_to_message) {
                            studentId = Number((_f = (_e = (_d = msg.reply_to_message.text) === null || _d === void 0 ? void 0 : _d.split(':')[1]) === null || _e === void 0 ? void 0 : _e.split('\n')[0]) === null || _f === void 0 ? void 0 : _f.trim());
                            if (!isNaN(studentId)) {
                                this.bot.sendMessage(studentId, "\uD83D\uDC68\u200D\uD83C\uDFEB O'qituvchi: ".concat(msg.text));
                            }
                            return [2 /*return*/];
                        }
                        return [2 /*return*/];
                }
            });
        }); });
    }
    BotService.prototype.showMainMenu = function (chatId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.bot.sendMessage(chatId, '🏠 Bosh menu', {
                    reply_markup: {
                        keyboard: [
                            [{ text: '🧮 Viktorina boshlash' }],
                            [
                                { text: '📞 Kontakt', request_contact: true },
                                { text: '📍 Joylashuv', request_location: true },
                            ],
                        ],
                        resize_keyboard: true,
                    },
                });
                return [2 /*return*/];
            });
        });
    };
    BotService.prototype.startQuiz = function (chatId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.botModel.findOneAndUpdate({ chatId: chatId }, {
                            quizActive: true,
                            currentQuestion: 0,
                            correctAnswers: 0,
                            currentAnswer: null,
                        })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.bot.sendMessage(chatId, '🧮 *Matematik Viktorina boshlandi!*\n\n' +
                                "\uD83D\uDCDD ".concat(QUESTIONS_PER_ROUND, " ta savol beriladi.\n") +
                                "➕ Qo'shish  ➖ Ayirish  ✖️ Ko'paytirish\n\n" +
                                'Javobni raqam bilan yozing 👇', { parse_mode: 'Markdown' })];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.sendNextQuestion(chatId, 0)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BotService.prototype.sendNextQuestion = function (chatId, questionIndex) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, expression, answer, progress;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = this.generateQuestion(), expression = _a.expression, answer = _a.answer;
                        return [4 /*yield*/, this.botModel.findOneAndUpdate({ chatId: chatId }, { currentAnswer: answer, currentQuestion: questionIndex })];
                    case 1:
                        _b.sent();
                        progress = '🟩'.repeat(questionIndex) +
                            '⬜'.repeat(QUESTIONS_PER_ROUND - questionIndex);
                        return [4 /*yield*/, this.bot.sendMessage(chatId, "\uD83D\uDCCA *Savol ".concat(questionIndex + 1, "/").concat(QUESTIONS_PER_ROUND, "*\n") +
                                "".concat(progress, "\n\n") +
                                "\uD83D\uDD22 *".concat(expression, " = ?*"), {
                                parse_mode: 'Markdown',
                                reply_markup: { remove_keyboard: true },
                            })];
                    case 2:
                        _b.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BotService.prototype.handleQuizAnswer = function (chatId, text, student) {
        return __awaiter(this, void 0, void 0, function () {
            var userAnswer, isCorrect, newCorrect, nextQuestion, resultMsg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userAnswer = parseInt(text.trim(), 10);
                        if (!isNaN(userAnswer)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.bot.sendMessage(chatId, '❗ Iltimos, faqat *raqam* kiriting!', {
                                parse_mode: 'Markdown',
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                    case 2:
                        isCorrect = userAnswer === student.currentAnswer;
                        newCorrect = student.correctAnswers + (isCorrect ? 1 : 0);
                        nextQuestion = student.currentQuestion + 1;
                        resultMsg = isCorrect
                            ? "\u2705 *To'g'ri!*"
                            : "\u274C *Noto'g'ri!* To'g'ri javob: *".concat(student.currentAnswer, "*");
                        return [4 /*yield*/, this.bot.sendMessage(chatId, resultMsg, { parse_mode: 'Markdown' })];
                    case 3:
                        _a.sent();
                        if (!(nextQuestion >= QUESTIONS_PER_ROUND)) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.botModel.findOneAndUpdate({ chatId: chatId }, { quizActive: false, correctAnswers: newCorrect })];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, this.showFinalResult(chatId, newCorrect)];
                    case 5:
                        _a.sent();
                        return [2 /*return*/];
                    case 6: return [4 /*yield*/, this.botModel.findOneAndUpdate({ chatId: chatId }, { correctAnswers: newCorrect })];
                    case 7:
                        _a.sent();
                        return [4 /*yield*/, this.sendNextQuestion(chatId, nextQuestion)];
                    case 8:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BotService.prototype.showFinalResult = function (chatId, correct) {
        return __awaiter(this, void 0, void 0, function () {
            var total, percentage, stars, emoji, comment;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        total = QUESTIONS_PER_ROUND;
                        percentage = Math.round((correct / total) * 100);
                        stars = '⭐'.repeat(Math.round((correct / total) * 5));
                        if (percentage === 100) {
                            emoji = '🏆';
                            comment = "Mukammal natija! Siz zo'rsiz!";
                        }
                        else if (percentage >= 80) {
                            emoji = '🥇';
                            comment = 'Ajoyib natija! Davom eting!';
                        }
                        else if (percentage >= 60) {
                            emoji = '🥈';
                            comment = 'Yaxshi, lekin yaxshilash mumkin!';
                        }
                        else if (percentage >= 40) {
                            emoji = '🥉';
                            comment = 'Mashq qilishni davom eting!';
                        }
                        else {
                            emoji = '📚';
                            comment = "Ko'proq mashq kerak, davom eting!";
                        }
                        return [4 /*yield*/, this.bot.sendMessage(chatId, "".concat(emoji, " *Viktorina yakunlandi!*\n") +
                                "".concat('─'.repeat(28), "\n") +
                                "\u2705 To'g'ri javoblar: *".concat(correct, "/").concat(total, "*\n") +
                                "\uD83D\uDCC8 Foiz: *".concat(percentage, "%*\n") +
                                "\u2B50 Baho: ".concat(stars || '—', "\n\n") +
                                "\uD83D\uDCAC _".concat(comment, "_"), {
                                parse_mode: 'Markdown',
                                reply_markup: {
                                    keyboard: [
                                        [{ text: "🔄 Yana o'ynash" }],
                                        [{ text: '🏠 Bosh menu' }],
                                    ],
                                    resize_keyboard: true,
                                },
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BotService.prototype.generateQuestion = function () {
        var ops = ['+', '-', '*'];
        var op = ops[Math.floor(Math.random() * ops.length)];
        var a, b, answer;
        if (op === '*') {
            a = Math.floor(Math.random() * 12) + 1;
            b = Math.floor(Math.random() * 12) + 1;
            answer = a * b;
        }
        else if (op === '-') {
            a = Math.floor(Math.random() * 49) + 2;
            b = Math.floor(Math.random() * (a - 1)) + 1;
            answer = a - b;
        }
        else {
            a = Math.floor(Math.random() * 50) + 1;
            b = Math.floor(Math.random() * 50) + 1;
            answer = a + b;
        }
        return { expression: "".concat(a, " ").concat(op, " ").concat(b), answer: answer };
    };
    BotService = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, mongoose_1.InjectModel)(bot_entity_1.Bot.name)),
        __metadata("design:paramtypes", [mongoose_2.Model])
    ], BotService);
    return BotService;
}());
exports.BotService = BotService;
