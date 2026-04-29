import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Bot, BotSchema } from './entites/bot.entity';
import { BotService } from './bot.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Bot.name, schema: BotSchema }]),
  ],
  providers: [BotService],
})
export class BotModule {}
