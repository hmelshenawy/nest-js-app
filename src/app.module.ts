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


@Module({
  imports: [ConfigModule.forRoot({isGlobal: true,}),  UsersModule, ProductsModule, BrandsModule, CategoriesModule, SubcategoriesModule, MongoosedbModule, AuthModule ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
