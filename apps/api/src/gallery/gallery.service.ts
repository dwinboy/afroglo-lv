import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class GalleryService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Public gallery feed — every published photo the admin has uploaded.
   * Featured images come first so the studio can lead with its best work,
   * then the admin's manual order, then newest first.
   */
  findPublished(opts: { category?: string; limit?: number } = {}) {
    const take = Math.min(Math.max(opts.limit || 200, 1), 500)

    return this.prisma.galleryItem.findMany({
      where: {
        isPublished: true,
        ...(opts.category?.trim() ? { category: opts.category.trim() } : {}),
      },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
      take,
      select: {
        id: true,
        title: true,
        caption: true,
        imageUrl: true,
        category: true,
        tags: true,
        isFeatured: true,
        createdAt: true,
      },
    })
  }
}
