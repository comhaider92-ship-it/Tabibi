import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
const FACILITY_TYPES = ['laboratory','radiology','diagnostics','imaging','hospital','clinic','medical_center','pharmacy'];
export class UpdateFacilityProfileDto {
 @IsOptional() @IsString() @MinLength(2) @MaxLength(180) name?:string;
 @IsOptional() @IsString() @IsIn(FACILITY_TYPES) facilityType?:string;
 @IsOptional() @IsString() @MinLength(2) @MaxLength(80) city?:string;
 @IsOptional() @IsString() @MinLength(2) @MaxLength(220) address?:string;
 @IsOptional() @IsString() @MaxLength(32) phone?:string|null;
 @IsOptional() @IsString() description?:string|null;
}
