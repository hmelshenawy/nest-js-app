import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { productProvider } from './products.schema';
import { MongoosedbModule } from 'src/mongoosedb/mongoosedb.module';
import { CategoriesModule } from 'src/categories/categories.module';
import { SubcategoriesModule } from 'src/subcategories/subcategories.module';
import { BrandsModule } from 'src/brands/brands.module';

@Module({
  imports: [MongoosedbModule, CategoriesModule, SubcategoriesModule, BrandsModule],
  controllers: [ProductsController],
  providers: [ProductsService, ...productProvider],
  exports: [ProductsService]
})
export class ProductsModule {}
