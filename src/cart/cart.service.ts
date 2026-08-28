import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import mongoose, { Model } from 'mongoose';
import { ProductsService } from 'src/products/products.service';


@Injectable()
export class CartService {
  constructor(
    @Inject("CART_MODEL")
    private readonly cartModel: Model<any>,
    private readonly productService: ProductsService,
  ) { }




  async getCartItems(userId: string) {
    const cart = await this.cartModel.findOne({ user: userId })
    if (!cart) {
      throw new NotFoundException("This Cart Is Not found!!")
    }
    //console.log(userId, cart)
    return cart;
  }

  async update(userId: string, updateCartDto: UpdateCartDto) {
    const cart = await this.cartModel.findOne({ user: userId })

    if (!cart) {
      throw new NotFoundException("Cart not found");
    }

    const currentItem = cart.items.find((item) => item.product.toString() === updateCartDto.productId)
    if (!currentItem) {
      throw new NotFoundException("item not found!!")
    }
    currentItem.quantity = updateCartDto.quantity

    await this.updateCartTotal(cart)

    return `This action updates a #${userId} cart`;
  }

  async remove(productId: string, userId: string) {
    const cart = await this.cartModel.findOne({ user: userId })
    if (!cart) {
      throw new NotFoundException("Cart Not Found!!")
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      throw new BadRequestException("Invalid ProductId!!")
    }
    const currentProduct = cart.items.find((item) => item.product.toString() == productId)
    if (!currentProduct) {
      throw new NotFoundException("product not found!!")
    }

    cart.items.remove(currentProduct)
    await this.updateCartTotal(cart)

    return {
      message: `This action removes a #${productId} cart`,
      cart: cart
    };
  }

  async clearCart(userId: string, session?: mongoose.ClientSession) {
    const cart = await this.cartModel.findOne({ user: userId })
    if (!cart) {
      throw new NotFoundException("Cart Not Found!!")
    }

    cart.items = []
    await this.updateCartTotal(cart, session)
    return {
      message: "Cart Cleared!!",
      cart
    }
  }

  async addCartItem(dto: AddCartItemDto, userId: string) {
    const product = await this.productService.findOne(dto.productId)

    const cart = await this.getOrCreateCart(userId)

    const currentItems = cart.items.find((item) => item.product.toString() === dto.productId)

    if (!currentItems) {
      cart.items.push({
        product: dto.productId,
        quantity: dto.quantity,
        price: product.data.price,
      })

      console.log("New Item Added successfuly!!")
    }

    if (currentItems) {
      currentItems.quantity += dto.quantity

      console.log("Quantity Increased successfuly!!")
    }


    await this.updateCartTotal(cart)
    return cart
  }

  private async getOrCreateCart(userId: string) {

    let cart = await this.cartModel.findOne({ user: userId })
    console.log("Searching Car!!")

    if (!cart) {
      cart = await this.cartModel.create({
        user: userId,
        items: [],
        totalPrice: 0
      })
      console.log("New Cart Created!!")
    }

    return cart
  }

  private calculateTotalPrice(items) {
    let total = 0

    for (const item of items) {
      total += item.price * item.quantity;
    }
    return total
  }

  private async updateCartTotal(cart, session?: mongoose.ClientSession) {
    cart.totalPrice = this.calculateTotalPrice(cart.items);
    await cart.save({ session });
  }
}
