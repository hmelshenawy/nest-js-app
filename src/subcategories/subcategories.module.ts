import { Module } from '@nestjs/common';
import { SubcategoriesService } from './subcategories.service';
import { SubcategoriesController } from './subcategories.controller';
import {subCategoryProvider} from "./subcategoires.schema";
import { CategoriesModule } from 'src/categories/categories.module';
import { Mongoose } from 'mongoose';
import { MongoosedbModule } from '../mongoosedb/mongoosedb.module';
@Module({
  imports: [CategoriesModule, MongoosedbModule,],
  controllers: [SubcategoriesController],
  providers: [SubcategoriesService, ...subCategoryProvider ],
  exports: [SubcategoriesService],
})
export class SubcategoriesModule {}
