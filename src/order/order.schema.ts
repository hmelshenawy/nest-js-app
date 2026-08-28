    import * as mongoose from 'mongoose';
    import { orderStatus } from './enum/order.status';


    const orderSchema = new mongoose.Schema({

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "USER",
            required: true
        },

        items: [{

            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "PRODUCT",
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                min: 1
            },

            price: {
                type: Number,
                required: true
            },

        }],

        totalPrice: {
            type: Number,
            default: 0,
        },

        status: {
            type: String,
            enum: Object.values(orderStatus),
            default: orderStatus.PENDING,
            required: true,
        },


    }, { timestamps: true })


    export const orderProvider = [
        {
            provide: 'ORDER_MODEL',
            useFactory: (connection: mongoose.Connection) => connection.model('ORDER', orderSchema),
            inject: ['DATABASE_CONNECTION'],
        }
    ]