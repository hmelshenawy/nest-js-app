import { PartialType } from '@nestjs/mapped-types';
import { AddCartItemDto } from './add-cart-item.dto';

export class UpdateCartDto extends PartialType(AddCartItemDto) { }
