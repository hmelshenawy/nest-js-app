import { Controller, Get, Post, Body, Res, Patch, Param, Delete, ValidationPipe, UsePipes, Query, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Roles } from 'src/auth/roles.decorator';
import { UserRole } from 'src/users/enums/user.role.enum';
import { JwtGuard } from 'src/auth/guards/jwt.auth.guard';
import { RoleGuard } from '../common/guards/role.guard';


@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) { }

  @Post()
  @UsePipes(new ValidationPipe)
  @UseGuards(JwtGuard, RoleGuard)
  @Roles(UserRole.MERCHENT)
  create(@Body() createCategoryDto: CreateCategoryDto) {



    return this.categoriesService.create(createCategoryDto);
  }

  @Get()
  @UseGuards(JwtGuard, RoleGuard)
  @Roles(UserRole.ADMIN)
  findAll(@Query() query) {
    const { page, limit } = query;
    return this.categoriesService.findAll(page, limit);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.categoriesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoriesService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoriesService.remove(id);
  }
}
