import { Module } from '@nestjs/common';
import { NoticationService } from './notication.service';
import { NoticationController } from './notication.controller';
import { BullModule } from '@nestjs/bullmq';
import { NotificationProcessor } from './notification.processor';

@Module({
  imports:[BullModule.registerQueue({
      name: 'notification',
    }),],
  controllers: [NoticationController],
  providers: [NoticationService, NotificationProcessor],
})
export class NoticationModule {}
