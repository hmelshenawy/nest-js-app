import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './register.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) { }
