import { IsBoolean, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
export class SaveFacilityPractitionerDto {
 @IsString() @MinLength(2) @MaxLength(120) fullName:string;
 @IsString() @MinLength(2) @MaxLength(120) specialty:string;
 @IsOptional() @IsInt() @Min(0) @Max(10000000) consultationPriceIqd?:number|null;
 @IsOptional() @IsBoolean() isActive?:boolean;
 @IsOptional() @IsInt() @Min(0) @Max(10000) sortOrder?:number;
}
