import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { BrandsModule } from './brands/brands.module';
import { CategoriesModule } from './categories/categories.module';
import { SubcategoriesModule } from './subcategories/subcategories.module';
import { MongoosedbModule } from './mongoosedb/mongoosedb.module';
import { AuthModule } from './auth/auth.module';
import { CartModule } from './cart/cart.module';
import { OrderModule } from './order/order.module';
import { EventEmitter2, EventEmitterModule } from '@nestjs/event-emitter';
import { NoticationModule } from './notication/notication.module';


@Module({
  imports: [ConfigModule.forRoot({isGlobal: true,}),
            EventEmitterModule.forRoot(), 
      UsersModule, ProductsModule, BrandsModule, CategoriesModule, SubcategoriesModule, MongoosedbModule, AuthModule, CartModule, OrderModule, NoticationModule ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
