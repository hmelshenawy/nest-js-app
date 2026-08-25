import {IsString, MinLength, IsNotEmpty} from "class-validator"

export class CreateCategoryDto {
    
    
    @IsString()
    @MinLength(3)
    @IsNotEmpty()
    name!: string;
    slug!: string;
}

