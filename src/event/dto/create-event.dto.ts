import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateEventDto {
  @ApiProperty({
    example: 'Tech Summit 2026',
    description: 'Título del evento',
    minLength: 3,
    maxLength: 16,
  })
  @IsString()
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  title: string;

  @ApiPropertyOptional({
    example: 'Conferencia anual de tecnología',
    description: 'Descripción del evento',
    minLength: 3,
    maxLength: 16,
  })
  @IsString()
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: '2026-06-15',
    description: 'Fecha del evento',
    type: 'string',
    format: 'date',
  })
  @IsDate()
  @IsNotEmpty()
  date: Date;

  @ApiProperty({
    example: 100,
    description: 'Capacidad máxima del evento',
    minimum: 1,
    maximum: 1000,
  })
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  @Max(1000)
  capacity: number;
}
