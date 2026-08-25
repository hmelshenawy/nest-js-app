import {IsString, MinLength, IsNotEmpty, IsMongoId} from "class-validator"

export class CreateSubcategoryDto {

@IsString()
@MinLength(2)
@IsNotEmpty()
name!: string;
//slug!: string;
@IsNotEmpty()
@IsMongoId()
category!: string;

}
