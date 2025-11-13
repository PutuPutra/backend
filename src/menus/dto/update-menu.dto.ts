import { PartialType } from '@nestjs/mapped-types';
import { CreateMenuDto } from './create-menu.dto';

// Use PartialType to make all fields optional for updates
export class UpdateMenuDto extends PartialType(CreateMenuDto) {}
