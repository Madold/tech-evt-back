import { IsNumber, IsOptional, IsPositive, Min } from 'class-validator';

export class PaginationDto {
  @IsOptional()
  @IsPositive()
  @IsNumber()
  limit?: number;
  @IsOptional()
  @IsNumber()
  @Min(1)
  offset?: number;
}
