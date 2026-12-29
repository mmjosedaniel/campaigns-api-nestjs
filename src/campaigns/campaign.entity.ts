import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum CampaignStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

@Entity('campaigns')
export class Campaign {
  @ApiProperty({ example: 1, readOnly: true })
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 'Promo Cyber Monday' })
  @Column()
  campaignName!: string;

  @ApiProperty({ example: 98421 })
  @Column('integer')
  sellerId!: number;

  @ApiProperty({ example: 150000 })
  @Column('integer')
  amount!: number;

  @ApiProperty({ example: 'CLP' })
  @Column({ length: 3 })
  currency!: string;

  @ApiProperty({ enum: CampaignStatus, example: CampaignStatus.ACTIVE })
  @Column('text')
  status!: CampaignStatus;

  @ApiProperty({ example: '2027-06-09T14:30:00.000Z', readOnly: true })
  @Column({ type: 'datetime', update: false })
  createdAt!: Date;

  @ApiProperty({ example: '2027-06-10T14:30:00.000Z' })
  @Column('datetime')
  expirationDate!: Date;

  @ApiProperty({ type: String, example: 'Descuentos de Cyber Monday', nullable: true })
  @Column({ type: 'text', nullable: true })
  description!: string | null;
}
