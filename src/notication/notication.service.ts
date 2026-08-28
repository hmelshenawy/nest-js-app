import { Injectable } from '@nestjs/common';
import {  OnEvent } from '@nestjs/event-emitter';
import type { OrderCreateEvent } from 'src/order/order-event.interface';

@Injectable()
export class NoticationService {
    constructor(
        
    ) { }

    @OnEvent("order-created")
    async sendNotification(data:OrderCreateEvent ) {
        console.log("data", data)
        console.log("Notification sent to:", data.userId)
    }

}
