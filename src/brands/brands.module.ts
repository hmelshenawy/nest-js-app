import { Module } from '@nestjs/common';
import { BrandsService } from './brands.service';
import { BrandsController } from './brands.controller';
import { brandProvider } from './brands.schema';
import { MongoosedbModule } from 'src/mongoosedb/mongoosedb.module';

@Module({
  imports : [MongoosedbModule],
  controllers: [BrandsController],
  providers: [BrandsService, ...brandProvider],
  exports: [BrandsService]
})
export class BrandsModule {}
