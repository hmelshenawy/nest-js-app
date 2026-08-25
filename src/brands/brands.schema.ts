import * as mongoose from 'mongoose';


export const brandSchema = new mongoose.Schema({

name: {
    type: String,
    required: true,
    unique: true
    
  },

  slug: {
    type: String,
    required: true,
  },

   image: {
    type: String,
    
  },

}, {timestamps: true })

// brandSchema.index(
//   { name: 1, category: 1, subcategory:1 },
//   { unique: true }
// );

export const brandProvider = [{
          provide: 'BRAND_MODEL',
                useFactory: (connection: mongoose.Connection) => connection.model('BRAND', brandSchema),
                inject: ['DATABASE_CONNECTION'],

}]