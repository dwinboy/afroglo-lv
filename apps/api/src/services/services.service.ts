import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

/** Who a service is for. `ALL` means unisex — it shows in every segment. */
const AUDIENCES = ['ALL', 'WOMEN', 'MEN', 'KIDS'] as const
type Audience = (typeof AUDIENCES)[number]

/** Accepts 'women', 'Female', 'kids', 'children'… and returns a stored value. */
function normalizeAudience(value: unknown): Audience | null {
  const raw = String(value ?? '').trim().toUpperCase()
  if (!raw) return null
  if (raw === 'FEMALE' || raw === 'WOMAN') return 'WOMEN'
  if (raw === 'MALE' || raw === 'MAN') return 'MEN'
  if (raw === 'CHILDREN' || raw === 'CHILD' || raw === 'KID') return 'KIDS'
  if (raw === 'EVERYONE' || raw === 'UNISEX') return 'ALL'
  return (AUDIENCES as readonly string[]).includes(raw) ? (raw as Audience) : null
}

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(category?: string, includeInactive = false, audience?: string) {
    // A segment view lists that segment plus everything marked unisex.
    const segment = normalizeAudience(audience)
    const audienceFilter = segment && segment !== 'ALL'
      ? { OR: [{ audience: segment }, { audience: 'ALL' }] }
      : {}

    return this.prisma.service.findMany({
      where: {
        ...(includeInactive ? {} : { isActive: true }),
        ...(category ? { category } : {}),
        ...audienceFilter,
      },
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    })
  }

  async findOne(id: string) {
    const s = await this.prisma.service.findUnique({ where: { id } })
    if (!s) throw new NotFoundException()
    return s
  }

  create(data: any) {
    return this.prisma.service.create({ data: this.withAudience(data) })
  }

  update(id: string, data: any) {
    return this.prisma.service.update({ where: { id }, data: this.withAudience(data) })
  }

  async remove(id: string) {
    await this.prisma.service.delete({ where: { id } })
    return { message: 'Service deleted' }
  }

  /** Keeps `audience` to the known set so the segment filters stay reliable. */
  private withAudience(data: any) {
    if (data?.audience === undefined) return data
    return { ...data, audience: normalizeAudience(data.audience) ?? 'ALL' }
  }
}
