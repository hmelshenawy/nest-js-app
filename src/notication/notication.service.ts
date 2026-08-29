import { InjectQueue } from '@nestjs/bullmq';
import {  Injectable } from '@nestjs/common';
import {  OnEvent } from '@nestjs/event-emitter';
import { Queue } from 'bullmq';
import type { OrderCreateEvent } from 'src/order/order-event.interface';

@Injectable()
export class NoticationService {
    constructor(
        @InjectQueue("notification")
        private readonly notificationQueue: Queue,
    ) { }

    @OnEvent("order-created")
    async sendNotification(data:OrderCreateEvent ) {
        // console.log("data", data)
        console.log("Notification Job Created:")
        await this.notificationQueue.add("send-order-notification", data, {attempts: 3})
    }

}
