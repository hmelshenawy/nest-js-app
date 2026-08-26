import * as mongoose from 'mongoose';


export const productSchema = new mongoose.Schema({

    "name": {
        type: String,
        required: true,
    },

    "slug": {
        type: String,
        required: true,
    },

    "description": {
        type: String,
        required: true,
    },

    "price": {
        type: Number,
        required: true
    },

    "category": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CATEGORY",
        required: true
    },

    "subcategory": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SUBCATEGORY",
        required: true
    },

    "brand": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "BRAND",
        required: true
    },

    "merchant": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "USER",
        required: true,
    }

}, {timestamps: true})

export const productProvider = [
    {
          provide: 'PRODUCT_MODEL',
            useFactory: (connection: mongoose.Connection) => connection.model('PRODUCT', productSchema),
            inject: ['DATABASE_CONNECTION'],
    }
]