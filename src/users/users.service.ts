import { ConflictException, Inject, Injectable, NotFoundException, Res, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginUserDto } from './dto/login.dto'
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(
    @Inject("USER_MODEL")
    private readonly userModel: Model<any>,
    private readonly jwtService: JwtService,

  ) { }
  async create(createUserDto: CreateUserDto) {
    console.log(createUserDto)
    const user = await this.userModel.findOne({ "email": createUserDto.email })
    if (user) {
      throw new ConflictException("Email Already Exists!!")

    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10)

    const userData = {
      name: createUserDto.name,
      email: createUserDto.email,
      passwordHash: hashedPassword,
    };

    const result = await this.userModel.create(userData)
    return result;
  }

  async login(dto: LoginUserDto) {
  
    const user = await this.userModel.findOne({ "email": dto.email })
    if (!user) {
      throw new NotFoundException("Invalid email or password!!")
    }
    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash)

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password!!');
    }

    const payload = {
      sub: user._id,
      email: user.email,
      role : user.role,
    };


    const accessToken =await this.jwtService.signAsync(payload)
    return {
      message: 'Login successful',
      "accessToken": accessToken,
      "role": user.role,
    };
  }




  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    updateUserDto
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
