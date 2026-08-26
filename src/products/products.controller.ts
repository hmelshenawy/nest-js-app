import { Controller, Get, Post, Req, Body, Patch, Param, Delete, Query, ParseIntPipe, DefaultValuePipe, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/register.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtGuard } from 'src/auth/guards/jwt.auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/auth/roles.decorator';
import { UserRole } from 'src/users/enums/user.role.enum';


@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Post()
  @UseGuards(JwtGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.MERCHENT)
  create(@Body() createProductDto: CreateProductDto, @Req() req: any) {
    const userId = req.user.userId;
    console.log(userId)
    return this.productsService.create(createProductDto, userId);
  }

  // (@Query('page', ParseIntPipe) bt2ol lel handler fi query asmo page 23mlo partintpip
  // newdefaultvalue 3shn lw request mfhosh value my3mlsh parseint l null value
  @Get()
  findAll(@Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(3), ParseIntPipe) limit: number,
    @Query('category') category: string,
    @Query('brand') brand: string,
    @Query('sort') sort: string,) {

    return this.productsService.findAll(page, limit, category, brand, sort);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.MERCHENT)
  update(@Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @Req() request: any
  ) {
    const userId = request.user.userId
    const role = request.user.role
    return this.productsService.update(id, updateProductDto, userId, role);
  }

  @Delete(':id')
  @UseGuards(JwtGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.MERCHENT)
  remove(@Param('id') id: string, @Req() request: any) {

    const userId = request.user.userId
    const role = request.user.role
    return this.productsService.remove(id, userId, role);
  }
}
