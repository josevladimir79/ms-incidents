import {
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';

export class CreateIncidentDto {
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;

  @IsString()
  @IsUrl()
  evidenceUrl: string;

  @IsNumber()
  @IsPositive()
  categoryId: number;

  @IsOptional()
  createdBy?: string;
}
