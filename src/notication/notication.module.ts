import { Module } from '@nestjs/common';
import { NoticationService } from './notication.service';
import { NoticationController } from './notication.controller';

@Module({
  controllers: [NoticationController],
  providers: [NoticationService],
})
export class NoticationModule {}
