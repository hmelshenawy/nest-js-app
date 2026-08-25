import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import mongoose, { Model } from 'mongoose';
import slugify from "slugify"


@Injectable()
export class BrandsService {
  constructor(
    @Inject("BRAND_MODEL")
    private readonly brandModel: Model<any>

  ) { }


  create(createBrandDto: CreateBrandDto) {
    const data = {
      ...createBrandDto,
      "slug": slugify(createBrandDto.name).toLowerCase()
    }
    const result = this.brandModel.create(data).catch(error =>{
      if(error.code === 11000){
        throw new ConflictException("Brand Already Exists!!")
      } throw error

    })

    return result;
  }

  async findAll(page = 1, limit = 2) {
    const skip = (page - 1) * limit;
    const totalItems = await this.brandModel.countDocuments();
    const totalPages = Math.ceil(totalItems / limit);
    const result = await this.brandModel.find({}).skip(skip).limit(limit)
    return {
      "message": "get all brands",
      "count": result.length,
      "total items": totalItems,
      "total page": totalPages,
      "page": page,
      "data": result
    };
  }

  async findOne(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Wrong Id Format!!")
    }
    const result = await this.brandModel.findById(id)
    if (!result) {
      throw new NotFoundException("Brand not found!!")
    }
    return {
      result: result
    };
  }

  // fil update 3 error momkn y7slo 1- id wrong format 2- id msh mwgod 3-brand name duplicated
  async update(id: string, updateBrandDto: UpdateBrandDto) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Wrong Id Format!!")
    }
    const updateData: any = { ...updateBrandDto }
    if (updateBrandDto.name) {
      updateData.slug = slugify(updateBrandDto.name!).toLowerCase()
    }
    const result = await this.brandModel.findByIdAndUpdate(id, updateData, { new: true }).catch(error => {
      if (error.code === 11000) {
        throw new ConflictException('Brand name already exists');

      }
      throw error
    })
    if(!result){
      throw new NotFoundException("Brand Not found")
    }
    return {
      "message": "update done!!",
      "result": result
    };
  }

  async remove(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("unValid Data Id!!")
    }

    const result = await this.brandModel.findByIdAndDelete(id)

    if (!result) {
      throw new NotFoundException('Not Found ID!!');
    }

    return {
      "message": `This action removes a #${id} brand`,
      result: result
    }
      ;
  }
}
