import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
export const FACILITY_TYPES = ['laboratory','radiology','diagnostics','imaging','hospital','clinic','medical_center','pharmacy'] as const;
export class CreateFacilityDto {
 @IsString() @MinLength(2) @MaxLength(180) name:string;
 @IsString() @IsIn([...FACILITY_TYPES]) facilityType:string;
 @IsString() @MaxLength(80) city:string;
 @IsString() @MaxLength(220) address:string;
 @IsOptional() @IsString() @MaxLength(32) phone?:string;
 @IsOptional() @IsString() description?:string;
}
