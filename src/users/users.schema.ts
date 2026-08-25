import * as mongoose from 'mongoose';

export const userSchema = new mongoose.Schema({

    "name": {
        type: String,
        required: true,
    },

    "email": {
        type: String,
        required: true,
        unique: true,
    },

    "passwordHash": {
        type: String,
        required: true,
    },
}, {timestamps: true})


export const userProvider = [
    {
          provide: 'USER_MODEL',
            useFactory: (connection: mongoose.Connection) => connection.model('USER', userSchema),
            inject: ['DATABASE_CONNECTION'],
    }
]