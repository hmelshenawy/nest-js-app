import * as mongoose from 'mongoose';

export const cartSchema = new mongoose.Schema({

    "user": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "USER",
        required: true,
        unique: true,
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'PRODUCT',
                required: true,
            },

            quantity: {
                type: Number,
                required: true,
                min: 1,
            },

            price: {
                type: Number,
                required: true,
            },
        },

    ],

    totalPrice: {
        type: Number,
        default: 0,
    }


}, { timestamps: true })


export const cartProvider = [
    {
        provide: 'CART_MODEL',
        useFactory: (connection: mongoose.Connection) => connection.model('CART', cartSchema),
        inject: ['DATABASE_CONNECTION'],
    }
]