import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/register.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import mongoose, { Model } from 'mongoose';
import slugify from 'slugify'
import { CategoriesService } from 'src/categories/categories.service';
import { SubcategoriesService } from 'src/subcategories/subcategories.service';
import { BrandsService } from 'src/brands/brands.service';
import { UserRole } from 'src/users/enums/user.role.enum';

@Injectable()
export class ProductsService {
  constructor(
    @Inject("PRODUCT_MODEL")
    private readonly productModel: Model<any>,
    private readonly catService: CategoriesService,
    private readonly subcatService: SubcategoriesService,
    private readonly brandService: BrandsService,
  ) { }

  // error momkn t7sl 1- category not found 2- subcat not found 3- brand not found
  //  4- subcategory doesnot belongs to same category ex cat computer subcateogry shoes msh m32ola tb3n
  async create(createProductDto: CreateProductDto, userId: string) {

    await this.catService.findOne(createProductDto.category);
    await this.brandService.findOne(createProductDto.brand);
    const subcategoryCategory = await this.subcatService.findOne(createProductDto.subcategory)
    const subcategoryCategoryId = subcategoryCategory.category._id.toString()

    if (subcategoryCategoryId !== createProductDto.category) {
      throw new BadRequestException(
        'Subcategory does not belong to selected category'
      );
    }

    const createData = {
      ...createProductDto,
      "slug": slugify(createProductDto.name).toLowerCase(),
      "merchant": userId
    }
    const result = await this.productModel.create(createData)

    return {
      "messag": 'This action adds a new product',
      "result": result
    }
      ;
  }

  async findAll(page = 1, limit = 5, category?: string,
    brand?: string, sort?: string,) {

    if (category && !mongoose.Types.ObjectId.isValid(category)) {
      throw new BadRequestException("InValid Category!!")
    }

    if (brand && !mongoose.Types.ObjectId.isValid(brand)) {
      throw new BadRequestException("InValid Brand!!")
    }

    const skip = (page - 1) * limit;
    const totalItems = await this.productModel.countDocuments();
    const totalPages = Math.ceil(totalItems / limit);

    const filter: any = {}

    if (category) {
      filter.category = category
    }

    if (brand) {
      filter.brand = brand
    }

    console.log("filter", filter)

    let sortOption = {};

    if (sort === "price") {
      sortOption = { price: 1 }
    }
    else if (sort === "-price") {
      sortOption = { price: -1 }
    } else if (sort) {
      throw new BadRequestException('Invalid sort option');
    }

    console.log("sort", sortOption, sort)
    const result = await this.productModel.find(filter).sort(sortOption).skip(skip).limit(limit).populate('category', 'name')
      .populate('subcategory', 'name')
      .populate('brand', 'name');

    return {
      "message": `This action returns all products`,
      "page": page,
      "total-items": totalItems,
      "total-pages": totalPages,
      "data": result
    };
  }

  // error elli momkn t7sl 1- mongoID not valid 2- id not available
  async findOne(id: string) {

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("InValid Product Id!!")
    }
    const result = await this.productModel.findById(id).populate('category', 'name')
      .populate('subcategory', 'name')
      .populate('brand', 'name');
    if (!result) {
      throw new NotFoundException("Product Not Found!!")
    }
    return {
      "message": `This action returns a #${id} product`,
      "data": result
    };
  }

  // errors elli momkn t7sl 1- mongoID not valid, 2- id not available 3- brand or cat or sub not valid
  // 3adi lw el product name is duplicated
  async update(id: string, updateProductDto: UpdateProductDto, userId: string, role: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("not valid id!!")
    }

    if (role != UserRole.ADMIN) {
      // owner validation by compare userid and currentproduct merchant id
      const currentProduct = await this.productModel.findById(id)

      if (!currentProduct) {
        throw new NotFoundException('Product not found');
      }

      const currentProductMerchant = currentProduct.merchant.toString()

      if (currentProductMerchant != userId) {
        throw new ForbiddenException("Not Allowed For current user!!")
      }
    }
    const hasCategory = !!updateProductDto.category;
    const hasSubcategory = !!updateProductDto.subcategory;

    // category and subcategory must be updated together - both true or false
    if (hasCategory !== hasSubcategory) {
      throw new BadRequestException(
        'Category and subcategory must be updated together'
      );
    }

    // checking if cat - subcat - brand are exists first 
    // each findone function from inside has excpetion handling so no need to handle it here
    if (updateProductDto.category) {
      await this.catService.findOne(updateProductDto.category!);
    }
    if (updateProductDto.subcategory) {
      await this.subcatService.findOne(updateProductDto.subcategory!);
    }
    if (updateProductDto.brand) {
      await this.brandService.findOne(updateProductDto.brand!);
    }

    if (hasCategory) {
      const newSubcategoryCategory = await this.subcatService.findOne(updateProductDto.subcategory!)
      const newSubcategoryCategoryId = newSubcategoryCategory.category._id.toString()
      if (newSubcategoryCategoryId != updateProductDto.category) {
        throw new BadRequestException("Sub does not belong to same Category!")
      }
    }

    const updateData: any = { ...updateProductDto }
    if (updateProductDto.name) {
      updateData.slug = slugify(updateProductDto.name).toLowerCase()
    }

    const result = await this.productModel.findByIdAndUpdate(id, updateData, { new: true })

    if (!result) {
      throw new NotFoundException('Product not found');
    }

    return {
      "message": `This action updates a #${id} product`,
      "result": result
    }

  }

  // errors mongoid not valid 2- id not availabe asln
  async remove(id: string, userId: string, role: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("InValid Product Id!!")
    }

    // if user is admin bypass the owner checkup
    if (role != UserRole.ADMIN) {
      // check the ownership of current product
      const currentProduct = await this.productModel.findById(id)
      if (!currentProduct) {
        throw new NotFoundException("Product Not Found!!")
      }
      const currentProductMerchant = currentProduct.merchant.toString()
      if (currentProductMerchant != userId) {
        throw new ForbiddenException("Not Allowed!!")
      }
    }

    const result = await this.productModel.findByIdAndDelete(id)
    if (!result) {
      throw new NotFoundException("Product not found!!")
    }
    return `This action removes a #${id} product`;
  }
}
