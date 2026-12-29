import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campaign } from './campaign.entity';
import { CreateCampaignDto } from './create-campaign.dto';
import { UpdateCampaignDto } from './update-campaign.dto';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private readonly campaigns: Repository<Campaign>,
  ) {}

  create(dto: CreateCampaignDto): Promise<Campaign> {
    const campaign = this.campaigns.create({
      ...dto,
      description: dto.description ?? null,
      createdAt: new Date(),
      expirationDate: this.parseExpirationDate(dto.expirationDate),
    });
    return this.campaigns.save(campaign);
  }

  findAll(): Promise<Campaign[]> {
    return this.campaigns.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Campaign> {
    this.validateId(id);
    const campaign = await this.campaigns.findOneBy({ id });
    if (!campaign) {
      throw new NotFoundException('La campaña no existe');
    }
    return campaign;
  }

  replace(id: number, dto: CreateCampaignDto): Promise<Campaign> {
    return this.update(id, { ...dto, description: dto.description ?? null });
  }

  async update(id: number, dto: UpdateCampaignDto): Promise<Campaign> {
    if (Object.values(dto).every(value => value === undefined)) {
      throw new BadRequestException('Envía al menos un campo para actualizar');
    }
    const campaign = await this.findOne(id);
    const { expirationDate, ...changes } = dto;
    if (expirationDate !== undefined) {
      campaign.expirationDate = this.parseExpirationDate(expirationDate);
    }
    this.campaigns.merge(campaign, changes);
    return this.campaigns.save(campaign);
  }

  async remove(id: number): Promise<void> {
    this.validateId(id);
    const result = await this.campaigns.delete(id);
    if (!result.affected) {
      throw new NotFoundException('La campaña no existe');
    }
  }

  private validateId(id: number): void {
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new BadRequestException('El id debe ser un entero positivo');
    }
  }

  private parseExpirationDate(value: string): Date {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) {
      throw new BadRequestException('expirationDate debe ser una fecha futura válida');
    }
    return date;
  }
}
