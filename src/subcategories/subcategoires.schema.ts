import * as mongoose from 'mongoose';



export const subCategorySchema = new mongoose.Schema({

    "name": {
        type: String,
        required: true,
       
    },

    "slug": {
        type: String,
        required: true,
    },

    "category": {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CATEGORY',
        required: true,
    },


}, { timestamps: true })

subCategorySchema.index(
  { name: 1, category: 1 },
  { unique: true }
);

export const subCategoryProvider = [
    {
          provide: 'SUBCATEGORY_MODEL',
            useFactory: (connection: mongoose.Connection) => connection.model('SUBCATEGORY', subCategorySchema),
            inject: ['DATABASE_CONNECTION'],
    }
]