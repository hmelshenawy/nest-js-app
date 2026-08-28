import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { MongoosedbModule } from 'src/mongoosedb/mongoosedb.module';
import { CartModule } from 'src/cart/cart.module';
import { orderProvider } from './order.schema';

@Module({
  imports: [MongoosedbModule, CartModule],
  controllers: [OrderController],
  providers: [OrderService, ...orderProvider],
})
export class OrderModule { }
