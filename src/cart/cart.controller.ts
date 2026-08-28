import { Controller, Get, Post, Req, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { JwtGuard } from 'src/auth/guards/jwt.auth.guard';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) { }


  @Post("/addItem")
  @UseGuards(JwtGuard)
  addItem(@Body() dto: AddCartItemDto, @Req() req: any) {
    const userId = req.user.userId
    return this.cartService.addCartItem(dto, userId)
  }

  @Get()
  @UseGuards(JwtGuard)
  getCart(@Req() req: any) {
    const userid = req.user.userId
    return this.cartService.getCartItems(userid);
  }


  @Patch()
  @UseGuards(JwtGuard)
  update(@Req() req: any, @Body() updateCartDto: UpdateCartDto) {
    const userId = req.user.userId
    return this.cartService.update(userId, updateCartDto);
  }

  @Delete(':productId')
  @UseGuards(JwtGuard)
  remove(@Param('productId') id: string, @Req() req: any) {
    const userId = req.user.userId
    return this.cartService.remove(id, userId);
  }

  @Delete()
  @UseGuards(JwtGuard)
  clearCart(@Req() req: any){
const userId = req.user.userId
return this.cartService.clearCart(userId)
  }
}
