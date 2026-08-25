import { IsString, MinLength, IsNotEmpty, IsEmail } from "class-validator"

export class LoginDto {


    @IsEmail()
    @IsString()
    email!: string;
    
    @IsString()
    @MinLength(8)
    password!: string;
}