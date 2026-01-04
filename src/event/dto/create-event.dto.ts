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
  @IsString()
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  title: string;

  @IsString()
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  @IsOptional()
  description?: string;

  @IsDate()
  @IsNotEmpty()
  date: Date;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  @Max(1000)
  capacity: number;
}
