import { IsString, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMenuDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  systemCode: string;

  @IsOptional()
  @IsString()
  parentData: string;

  @IsOptional()
  @IsString()
  parentId: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateMenuDto) // Enable recursive validation
  children?: CreateMenuDto[];
}
