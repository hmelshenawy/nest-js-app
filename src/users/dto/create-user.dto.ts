import { IsString, MinLength, IsNotEmpty, IsEmail} from "class-validator"

export class CreateUserDto {

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name! : string;
    @IsEmail()
    @IsString()
    email! : string;
    @IsString()
    @MinLength(8)
    password! : string ; 
}
