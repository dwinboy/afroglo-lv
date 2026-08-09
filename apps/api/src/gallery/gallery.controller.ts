import { Controller, Get, Query } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { GalleryService } from './gallery.service'

@ApiTags('gallery')
@Controller('gallery')
export class GalleryController {
  constructor(private readonly gallery: GalleryService) {}

  /** Public — powers the /gallery page and the homepage gallery strip. */
  @Get()
  @ApiOperation({ summary: 'List published gallery photos' })
  findAll(
    @Query('category') category?: string,
    @Query('limit') limit?: string,
  ) {
    return this.gallery.findPublished({ category, limit: Number(limit) || undefined })
  }
}
