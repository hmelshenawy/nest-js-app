import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtGuard } from 'src/auth/guards/jwt.auth.guard';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

@Post()
@UseGuards(JwtGuard)
  create(@Req() req: any){
    const userId = req.user.userId
    console.log("useridd",userId)
    return this.orderService.createOrder(userId)
  }
  
}
