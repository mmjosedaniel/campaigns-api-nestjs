import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum, IsInt, IsISO4217CurrencyCode, IsISO8601, IsOptional, IsPositive,
  IsString, Length, Matches, Max, MaxLength,
} from 'class-validator';
import { CampaignStatus } from './campaign.entity';

export class CreateCampaignDto {
  @ApiProperty({ example: 'Promo Cyber Monday', minLength: 1, maxLength: 100 })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(1, 100)
  campaignName!: string;

  @ApiProperty({ example: 98421, type: 'integer', minimum: 1 })
  @IsInt()
  @IsPositive()
  @Max(Number.MAX_SAFE_INTEGER)
  sellerId!: number;

  @ApiProperty({
    example: 150000, type: 'integer', minimum: 1,
    description: 'Monto en unidades mínimas de la moneda. Para CLP se expresa en pesos.',
  })
  @IsInt()
  @IsPositive()
  @Max(Number.MAX_SAFE_INTEGER)
  amount!: number;

  @ApiProperty({ example: 'CLP', description: 'Código ISO 4217 en mayúsculas.' })
  @Matches(/^[A-Z]{3}$/)
  @IsISO4217CurrencyCode()
  currency!: string;

  @ApiProperty({ enum: CampaignStatus, example: CampaignStatus.ACTIVE })
  @IsEnum(CampaignStatus)
  status!: CampaignStatus;

  @ApiProperty({
    format: 'date-time', example: '2027-06-10T14:30:00Z',
    description: 'Fecha futura en ISO 8601 con zona horaria.',
  })
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(/^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/, {
    message: 'expirationDate debe incluir fecha, hora y zona horaria, por ejemplo 2027-06-10T14:30:00Z',
  })
  expirationDate!: string;

  @ApiPropertyOptional({
    type: String, example: 'Descuentos de Cyber Monday', maxLength: 1000, nullable: true,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string | null;
}
