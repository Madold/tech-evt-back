import { IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @ApiPropertyOptional({
    example: 10,
    description: 'Número de elementos por página',
    minimum: 1,
    default: 10,
  })
  @IsOptional()
  @IsPositive()
  @IsNumber()
  limit?: number;

  @ApiPropertyOptional({
    example: 0,
    description: 'Número de elementos a saltar',
    minimum: 1,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  offset?: number;
}
