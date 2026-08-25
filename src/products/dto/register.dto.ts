import { IsString, MinLength, IsNotEmpty, IsMongoId, IsNumber, IsPositive} from "class-validator"


export class CreateProductDto {
    @IsString()
    @MinLength(2)
    @IsNotEmpty()
    name!: string;

    @IsString()
    @MinLength(20)
    @IsNotEmpty()
    description!: string;

    @IsNumber()
    @IsPositive()
    price!: number;

    @IsMongoId()
    @IsNotEmpty()
    category!: string;

    @IsNotEmpty()
    @IsMongoId()
    subcategory!: string;

    @IsNotEmpty()
    @IsMongoId()
    brand!: string;

}
