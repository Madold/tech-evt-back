import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsPositive } from 'class-validator';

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
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  offset?: number;
}
