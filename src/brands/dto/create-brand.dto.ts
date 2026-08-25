import {IsString, MinLength, IsNotEmpty, IsOptional} from "class-validator"


export class CreateBrandDto { // bt7ot fil Dto bs el data elli htygi fil request.

    @IsString()
    @MinLength(2)
    @IsNotEmpty()
    name!: string;

    
    @IsString() 
    @IsOptional()
    image?: string


}
