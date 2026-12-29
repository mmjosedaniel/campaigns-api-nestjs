import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampaignsModule } from './campaigns/campaigns.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoLoadEntities: true,
      synchronize: true,
      ...(process.env.NODE_ENV === 'test'
        ? {}
        : { location: 'campaigns.sqlite', autoSave: true }),
    }),
    CampaignsModule,
  ],
})
export class AppModule {}
