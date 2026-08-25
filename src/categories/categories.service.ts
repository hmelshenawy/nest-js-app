import { Injectable, Inject, HttpException, HttpStatus, BadRequestException,ConflictException, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import mongoose, { Model } from 'mongoose';
import   slugify  from 'slugify';

@Injectable()
export class CategoriesService {
  constructor(
    @Inject('CATEGORY_MODEL')
    private categoryModel: Model<any>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto ) {
    createCategoryDto.slug =slugify( createCategoryDto.name);
  
    const data = await this.categoryModel.create(createCategoryDto).catch(error =>{
      if (error.code === 11000){
        throw new ConflictException('Category name already exists');
      } throw error
    })
    return data;
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const totalItems = await this.categoryModel.countDocuments();
    const totalPages = Math.ceil(totalItems / limit);

    const data =await this.categoryModel.find({}).skip(skip).limit(limit)  ;

    return {
    
       "message": "Data Called Successfully",
       "page": page,
       "total-items": totalItems,
       "total-pages": totalPages,
      "data": data
     };
  }
 
  async findOne(id: string) {
    if(!mongoose.Types.ObjectId.isValid(id)){
      throw new BadRequestException("InValid Category Id!!")
    }
    const data =await this.categoryModel.findById(id)
    console.log(data)
    if (!data){
      throw new NotFoundException ('Not Found ID!!');
    }

    return {"message": "successed",
      "data": data
    } ;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const slugger = slugify(updateCategoryDto.name!).toLowerCase()
    updateCategoryDto.slug = slugger;

    if(!mongoose.Types.ObjectId.isValid(id)){
      throw new BadRequestException("error!!")
    }

    const data = await this.categoryModel.findByIdAndUpdate(id, updateCategoryDto,{ new: true })
  .catch(error =>{
    if (error.code === 11000){
      throw new ConflictException('Category name already exists' );
  
    }
     throw error

  })
  if(!data){
    throw new NotFoundException("not found!!")
  }

    return {"message": "updated successfully!!",
      "data": data
    };
  }

  async remove(id: string) {
    if(!mongoose.Types.ObjectId.isValid(id)){
      throw new BadRequestException("error!!")
    }
    const data = await this.categoryModel.findByIdAndDelete(id)
    if (!data){
      throw new NotFoundException ('Not Found ID!!');
    }
    return {"message": "Deleted !!"} ;
  }
}
