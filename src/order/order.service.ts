import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import mongoose, {  Model } from 'mongoose';
import { CartService } from 'src/cart/cart.service';

@Injectable()
export class OrderService {
    constructor(
        @Inject("ORDER_MODEL")
        private readonly orderModel: Model<any>,
        @Inject("DATABASE_CONNECTION")
        private readonly mongooseInstance: mongoose.Mongoose,
        private readonly cartService: CartService,
    ) { }

    async createOrder(userId: string) {
        const cart = await this.cartService.getCartItems(userId)

        const items = cart.items
        if (items.length === 0) {
            throw new BadRequestException("Cart Is Empty!!")
        }

        const session = await this.mongooseInstance.connection.startSession()
        session.startTransaction()
        try {
            const itemsSnapshot = items.map((item) => {
                return {
                    product: item.product,
                    quantity: item.quantity,
                    price: item.price,

                };
            });

            const orderSnapshot = {
                user: userId,
                items: itemsSnapshot,
                totalPrice: cart.totalPrice,
            }

            const order = await this.orderModel.create([orderSnapshot], { session })
            await this.cartService.clearCart(userId,session)
            await session.commitTransaction();
            return order
        } catch (error) {
            await session.abortTransaction();
            console.error('Create Order Transaction Error:', error);

            throw error;
        } finally {
            await session.endSession();
        }

    }


}
