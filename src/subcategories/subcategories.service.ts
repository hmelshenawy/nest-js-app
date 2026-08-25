import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';
import mongoose, { Model } from 'mongoose';
import slugify from "slugify"
import { CategoriesService } from 'src/categories/categories.service';

@Injectable()
export class SubcategoriesService {
  constructor(
    @Inject("SUBCATEGORY_MODEL")
    private subCategoryModel: Model<any>,

    private categoriesService: CategoriesService) { }


  async create(createSubcategoryDto: CreateSubcategoryDto) {


    const slugger = {
      ...createSubcategoryDto,
      slug: slugify(createSubcategoryDto.name).toLowerCase()
    }

    const category = await this.categoriesService.findOne(createSubcategoryDto.category);


    const data = await this.subCategoryModel.create(slugger).catch(error => {
      if (error.code === 11000) {
        throw new ConflictException('Subcategory name already exists');
      }
      throw error
    })

    await data.populate('category', 'name');

    return data;
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const totalItems = await this.subCategoryModel.countDocuments();
    const totalPages = Math.ceil(totalItems / limit);

    const data = await this.subCategoryModel.find({}).limit(limit).skip(skip).populate('category', 'name')
    return {

      "message": "Data Called Successfully",
      "page": page,
      "total-items": totalItems,
      "total-pages": totalPages,
      "data": data
    };
  }

  async findOne(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("SubCategory Id is not valid!!")
    }

    const data = await this.subCategoryModel.findById(id).populate('category', 'name')

    if (!data) {
      throw new NotFoundException("SubCategory not found!!")
    }

    return data;
  }

  async update(id: string, updateSubcategoryDto: UpdateSubcategoryDto) {
    const updateData: any = { ...updateSubcategoryDto }

    if (updateSubcategoryDto.name) {

      updateData.slug = slugify(updateSubcategoryDto.name!).toLowerCase()

    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("error!!")
    }

    const data = await this.subCategoryModel.findByIdAndUpdate(id, updateData, { new: true }).catch(
      error => {
        if (error.code === 11000) {
          throw new ConflictException('Category name already exists');

        }
        throw error

      }
    )

    if (!data) {
  throw new NotFoundException('Subcategory not found');
}

    return data;
  }

  async remove(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("subCategory not found !!")
    }
    const data = await this.subCategoryModel.findByIdAndDelete(id)
    if (!data){
      throw new NotFoundException ('Not Found ID!!');
    }
    return data;
  }
}
