/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsInt } from 'class-validator';

export class ReorderMenuDto {
  @IsInt()
  newOrder: number;
}
