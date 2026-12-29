import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Put,
} from '@nestjs/common';
import {
  ApiBadRequestResponse, ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse,
  ApiOkResponse, ApiOperation, ApiTags,
} from '@nestjs/swagger';
import { Campaign } from './campaign.entity';
import { CampaignsService } from './campaigns.service';
import { CreateCampaignDto } from './create-campaign.dto';
import { UpdateCampaignDto } from './update-campaign.dto';

@ApiTags('Campañas')
@Controller('campaigns')
export class CampaignsController {
  constructor(private readonly campaigns: CampaignsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una campaña' })
  @ApiCreatedResponse({ type: Campaign })
  @ApiBadRequestResponse({ description: 'Datos de campaña inválidos.' })
  create(@Body() dto: CreateCampaignDto) {
    return this.campaigns.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar las campañas' })
  @ApiOkResponse({ type: [Campaign] })
  findAll() {
    return this.campaigns.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consultar una campaña por id' })
  @ApiOkResponse({ type: Campaign })
  @ApiBadRequestResponse({ description: 'Id inválido.' })
  @ApiNotFoundResponse({ description: 'La campaña no existe.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.campaigns.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Reemplazar los datos de una campaña' })
  @ApiOkResponse({ type: Campaign })
  @ApiBadRequestResponse({ description: 'Id o datos inválidos.' })
  @ApiNotFoundResponse({ description: 'La campaña no existe.' })
  replace(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateCampaignDto) {
    return this.campaigns.replace(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar uno o más campos' })
  @ApiOkResponse({ type: Campaign })
  @ApiBadRequestResponse({ description: 'Id o cambios inválidos.' })
  @ApiNotFoundResponse({ description: 'La campaña no existe.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCampaignDto) {
    return this.campaigns.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar una campaña' })
  @ApiNoContentResponse({ description: 'Campaña eliminada.' })
  @ApiBadRequestResponse({ description: 'Id inválido.' })
  @ApiNotFoundResponse({ description: 'La campaña no existe.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.campaigns.remove(id);
  }
}
