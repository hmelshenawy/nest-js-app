import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtGuard } from './guards/jwt.auth.guard';
import type { Request } from 'express';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post("/register")
  create(@Body() registerDto: RegisterDto) {
    return this.authService.create(registerDto);
  }

    @Post("/login")
  login(@Body() logindto: LoginDto) {
    return this.authService.login(logindto);
  }

  @Get("/profile")
  @UseGuards(JwtGuard)
  profile(@Req() req: Request){
   return req.user
  }

}
