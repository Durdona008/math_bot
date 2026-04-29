import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';                         
import { Bot, BotDocument } from './entites/bot.entity';
import * as TelegramBot from 'node-telegram-bot-api';

const QUESTIONS_PER_ROUND = 10;

type Operation = '+' | '-' | '*';

interface MathQuestion {
  expression: string;
  answer: number;
}

@Injectable()
export class BotService {
  private bot: TelegramBot;
  private teacherId: number = Number(process.env.TEACHERID as string);

  constructor(@InjectModel(Bot.name) private botModel: Model<BotDocument>) {
    this.bot = new TelegramBot(process.env.BOT_TOKEN as string, {
      polling: true,
    });

    this.bot.setMyCommands([
      { command: '/start', description: "Botdan ro'yxatdan o'tishingiz mumkin" },
      { command: '/amallar', description: 'Bot amallari' },
      { command: '/quiz', description: 'Matematik viktorinani boshlash' },
    ]);


    this.bot.onText(/\/start/, async (msg) => {
      const chatId: number = msg.chat.id;
      const foundedStudent = await this.botModel.findOne({ chatId });

      if (!foundedStudent) {
        await this.botModel.create({ chatId, name: msg.from?.first_name });
        this.bot.sendMessage(
          chatId,
          "✅ Siz botdan ro'yxatdan o'tdingiz!\n\n" +
            '🧮 Matematik viktorinani boshlash uchun /quiz ni bosing.',
        );
      } else {
        this.bot.sendMessage(
          chatId,
          "👋 Xush kelibsiz!\n\n🧮 Matematik viktorina uchun /quiz ni bosing.",
        );
      }
    });

   
    this.bot.onText(/\/amallar/, async (msg) => {
      const chatId: number = msg.chat.id;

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
    });


    this.bot.onText(/\/quiz/, async (msg) => {
      const chatId: number = msg.chat.id;
      await this.startQuiz(chatId);
    });

  
    this.bot.on('message', async (msg) => {
      const chatId: number = msg.chat.id;
      const name: string = msg.from?.first_name as string;

      if (msg.text === '🧮 Viktorina boshlash') {
        await this.startQuiz(chatId);
        return;
      }

 
      if (msg.text === "🔄 Yana o'ynash") {
        await this.startQuiz(chatId);
        return;
      }

    
      if (msg.text === '🏠 Bosh menu') {
        await this.showMainMenu(chatId);
        return;
      }

    
      const student = await this.botModel.findOne({ chatId });
      if (student?.quizActive && msg.text && !msg.text.startsWith('/')) {
        await this.handleQuizAnswer(chatId, msg.text, student);
        return;
      } 

      
      if (msg.video_note) {
        this.bot.sendMessage(this.teacherId, `👤 ${name}`);
        this.bot.sendVideoNote(this.teacherId, msg.video_note.file_id);
        return;
      }


      if (msg.voice && msg.reply_to_message) {
        const studentId: number = Number(
          msg.reply_to_message.text?.split(':')[1]?.trim(),
        );
        if (!isNaN(studentId)) {
          this.bot.sendVoice(studentId, msg.voice.file_id);
        }
        return;
      }

 
      if (msg.voice) {
        this.bot.sendVoice(this.teacherId, msg.voice.file_id);
        return;
      }

     
      if (msg.audio) {
        this.bot.sendAudio(this.teacherId, msg.audio.file_id);
        return;
      }

      if (msg.location) {
        this.bot.sendMessage(this.teacherId, `📍 ${name}`);
        this.bot.sendLocation(
          this.teacherId,
          msg.location.latitude,
          msg.location.longitude,
        );
        return;
      }


      if (msg.contact) {
        await this.botModel.findOneAndUpdate(
          { chatId },
          { phone: msg.contact.phone_number },
        );
        this.bot.sendMessage(this.teacherId, `📞 ${name}`);
        this.bot.sendContact(this.teacherId, msg.contact.phone_number, name);
        return;
      }

      if (
        chatId !== this.teacherId &&
        msg.text &&
        !['/start', '/amallar', '/quiz'].includes(msg.text)
      ) {
        this.bot.sendMessage(
          this.teacherId,
          `chatId: ${chatId}\nIsmi: ${name}\n💬 ${msg.text}`,
        );
        return;
      }

      if (
        chatId === this.teacherId &&
        msg.text &&
        !['/start', '/amallar', '/quiz'].includes(msg.text) &&
        msg.reply_to_message
      ) {
        const studentId: number = Number(
          msg.reply_to_message.text?.split(':')[1]?.split('\n')[0]?.trim(),
        );
        if (!isNaN(studentId)) {
          this.bot.sendMessage(studentId, `👨‍🏫 O'qituvchi: ${msg.text}`);
        }
        return;
      }
    });
  }


  private async showMainMenu(chatId: number) {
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
  }

  private async startQuiz(chatId: number) {
    await this.botModel.findOneAndUpdate(
      { chatId },
      {
        quizActive: true,
        currentQuestion: 0,
        correctAnswers: 0,
        currentAnswer: null,
      },
    );

    await this.bot.sendMessage(
      chatId,
      '🧮 *Matematik Viktorina boshlandi!*\n\n' +
        `📝 ${QUESTIONS_PER_ROUND} ta savol beriladi.\n` +
        "➕ Qo'shish  ➖ Ayirish  ✖️ Ko'paytirish\n\n" +
        'Javobni raqam bilan yozing 👇',
      { parse_mode: 'Markdown' },
    );

    await this.sendNextQuestion(chatId, 0);
  }

  private async sendNextQuestion(chatId: number, questionIndex: number) {
    const { expression, answer } = this.generateQuestion();

    await this.botModel.findOneAndUpdate(
      { chatId },
      { currentAnswer: answer, currentQuestion: questionIndex },
    );

    const progress =
      '🟩'.repeat(questionIndex) +
      '⬜'.repeat(QUESTIONS_PER_ROUND - questionIndex);

    await this.bot.sendMessage(
      chatId,
      `📊 *Savol ${questionIndex + 1}/${QUESTIONS_PER_ROUND}*\n` +
        `${progress}\n\n` +
        `🔢 *${expression} = ?*`,
      {
        parse_mode: 'Markdown',
        reply_markup: { remove_keyboard: true },
      },
    );
  }

  private async handleQuizAnswer(
    chatId: number,
    text: string,
    student: BotDocument,
  ) {
    const userAnswer = parseInt(text.trim(), 10);

    if (isNaN(userAnswer)) {
      await this.bot.sendMessage(chatId, '❗ Iltimos, faqat *raqam* kiriting!', {
        parse_mode: 'Markdown',
      });
      return;
    }

    const isCorrect = userAnswer === student.currentAnswer;
    const newCorrect = student.correctAnswers + (isCorrect ? 1 : 0);
    const nextQuestion = student.currentQuestion + 1;

    const resultMsg = isCorrect
      ? `✅ *To'g'ri!*`
      : `❌ *Noto'g'ri!* To'g'ri javob: *${student.currentAnswer}*`;

    await this.bot.sendMessage(chatId, resultMsg, { parse_mode: 'Markdown' });

    if (nextQuestion >= QUESTIONS_PER_ROUND) {
      await this.botModel.findOneAndUpdate(
        { chatId },
        { quizActive: false, correctAnswers: newCorrect },
      );
      await this.showFinalResult(chatId, newCorrect);
      return;
    }

    await this.botModel.findOneAndUpdate({ chatId }, { correctAnswers: newCorrect });
    await this.sendNextQuestion(chatId, nextQuestion);
  }

  private async showFinalResult(chatId: number, correct: number) {
    const total = QUESTIONS_PER_ROUND;
    const percentage = Math.round((correct / total) * 100);
    const stars = '⭐'.repeat(Math.round((correct / total) * 5));

    let emoji: string;
    let comment: string;

    if (percentage === 100)      { emoji = '🏆'; comment = "Mukammal natija! Siz zo'rsiz!"; }
    else if (percentage >= 80)   { emoji = '🥇'; comment = 'Ajoyib natija! Davom eting!'; }
    else if (percentage >= 60)   { emoji = '🥈'; comment = 'Yaxshi, lekin yaxshilash mumkin!'; }
    else if (percentage >= 40)   { emoji = '🥉'; comment = 'Mashq qilishni davom eting!'; }
    else                         { emoji = '📚'; comment = "Ko'proq mashq kerak, davom eting!"; }

    await this.bot.sendMessage(
      chatId,
      `${emoji} *Viktorina yakunlandi!*\n` +
        `${'─'.repeat(28)}\n` +
        `✅ To'g'ri javoblar: *${correct}/${total}*\n` +
        `📈 Foiz: *${percentage}%*\n` +
        `⭐ Baho: ${stars || '—'}\n\n` +
        `💬 _${comment}_`,
      {
        parse_mode: 'Markdown',
        reply_markup: {
          keyboard: [
            [{ text: "🔄 Yana o'ynash" }],
            [{ text: '🏠 Bosh menu' }],
          ],
          resize_keyboard: true,
        },
      },
    );
  }

  private generateQuestion(): MathQuestion {
    const ops: Operation[] = ['+', '-', '*'];
    const op = ops[Math.floor(Math.random() * ops.length)];

    let a: number, b: number, answer: number;

    if (op === '*') {
      a = Math.floor(Math.random() * 12) + 1;
      b = Math.floor(Math.random() * 12) + 1;
      answer = a * b;
    } else if (op === '-') {
      a = Math.floor(Math.random() * 49) + 2;
      b = Math.floor(Math.random() * (a - 1)) + 1;
      answer = a - b;
    } else {
      a = Math.floor(Math.random() * 50) + 1;
      b = Math.floor(Math.random() * 50) + 1;
      answer = a + b;
    }

    return { expression: `${a} ${op} ${b}`, answer };
  }
}
