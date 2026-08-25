import * as mongoose from 'mongoose';
import { Connection } from 'mongoose';



export const CategorySchema = new mongoose.Schema({
name: {
    type: String,
    required: true,
    unique: true
  },

  slug: {
    type: String,
    required: true,
  },
  

}, {timestamps : true})


export const CategoryProviders = [
  {
    provide: 'CATEGORY_MODEL',
    useFactory: (connection: Connection) => connection.model('CATEGORY', CategorySchema),
    inject: ['DATABASE_CONNECTION'],
  },
];