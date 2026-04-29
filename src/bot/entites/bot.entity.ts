import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BotDocument = Bot & Document;

@Schema()
export class Bot {
  @Prop({ required: true, unique: true })
  chatId: number;

  @Prop()
  name: string;

  @Prop()
  phone: string;

  @Prop({ default: false })
  quizActive: boolean;

  @Prop({ default: 0 })
  currentQuestion: number;

  @Prop({ default: 0 })
  correctAnswers: number;

  @Prop({ default: null })
  currentAnswer: number;
}

export const BotSchema = SchemaFactory.createForClass(Bot);