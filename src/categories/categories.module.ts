import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { MongoosedbModule } from '../mongoosedb/mongoosedb.module';
import {  CategoryProviders } from './category.schema';

@Module({
  imports: [
    MongoosedbModule
  ],
  controllers: [CategoriesController],
  providers: [CategoriesService, ...CategoryProviders],
  exports: [CategoriesService],
})
export class CategoriesModule {}
