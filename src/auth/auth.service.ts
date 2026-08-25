import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UsersService } from 'src/users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
  ) { }

  async create(registerDta: RegisterDto) {
    const result = await this.userService.create(registerDta)
    return result;
  }

  async login(logindto: LoginDto) {
    return await this.userService.login(logindto)

  }


}
