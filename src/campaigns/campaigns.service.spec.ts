import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Campaign } from './campaign.entity';
import { CampaignsService } from './campaigns.service';

describe('CampaignsService', () => {
  const repo = { findOneBy: jest.fn(), save: jest.fn(), delete: jest.fn() };
  const service = new CampaignsService(repo as unknown as Repository<Campaign>);

  it('rechaza el vencimiento pasado sin guardar', async () => {
    repo.findOneBy.mockResolvedValueOnce({ id: 1 });
    await expect(service.update(1, { expirationDate: '2000-01-01T00:00:00Z' }))
      .rejects.toThrow(BadRequestException);
    expect(repo.save).not.toHaveBeenCalled();
  });

  it('informa cuando no se eliminó ninguna fila', async () => {
    repo.delete.mockResolvedValueOnce({ affected: 0 });
    await expect(service.remove(5)).rejects.toThrow(NotFoundException);
  });
});
