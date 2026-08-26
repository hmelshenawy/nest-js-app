import * as mongoose from 'mongoose';
import { UserRole } from './enums/user.role.enum';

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

    role: {
        type: String,
        enum: UserRole,
        default: UserRole.CUSTOMER,
        required: true,
    }

}, { timestamps: true })


export const userProvider = [
    {
        provide: 'USER_MODEL',
        useFactory: (connection: mongoose.Connection) => connection.model('USER', userSchema),
        inject: ['DATABASE_CONNECTION'],
    }
]