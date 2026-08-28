import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { cartProvider } from './cart.schema';
import { MongoosedbModule } from 'src/mongoosedb/mongoosedb.module';
import { ProductsModule } from 'src/products/products.module';

@Module({
  imports: [MongoosedbModule, ProductsModule],
  controllers: [CartController],
  providers: [CartService, ...cartProvider ],
  exports: [CartService]
})
export class CartModule { }
