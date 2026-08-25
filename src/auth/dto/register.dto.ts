import { IsString, MinLength, IsNotEmpty, IsEmail } from "class-validator"

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name!: string;
    @IsEmail()
    @IsString()
    email!: string;
    @IsString()
    @MinLength(8)
    password!: string;
}
