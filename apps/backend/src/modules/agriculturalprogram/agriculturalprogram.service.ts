import { Injectable, NotFoundException } from "@nestjs/common"
import { getDB } from "../common/database/database.client"
import { agriculturalprograms } from "@repo/db/schema"
import { eq, ilike, or, count, desc } from "drizzle-orm"

@Injectable()
export class AgriculturalProgramService {
  private get db() { return getDB() }

  async findAll({ search, status, page, limit }: { search?: string; status?: string; page: number; limit: number }) {
    const offset = (page - 1) * limit
    const data = await this.db.select().from(agriculturalprograms).orderBy(desc(agriculturalprograms.createdAt)).limit(limit).offset(offset)
    const [{ value: total }] = await this.db.select({ value: count() }).from(agriculturalprograms)
    return { data, total, page, totalPages: Math.ceil(total / limit) }
  }

  async findOne(id: number) {
    const [item] = await this.db.select().from(agriculturalprograms).where(eq(agriculturalprograms.id, id))
    if (!item) throw new NotFoundException("Not found")
    return item
  }

  async create(data: any) {
    const [item] = await this.db.insert(agriculturalprograms).values(data).returning()
    return item
  }

  async update(id: number, data: any) {
    const [item] = await this.db.update(agriculturalprograms).set(data).where(eq(agriculturalprograms.id, id)).returning()
    if (!item) throw new NotFoundException("Not found")
    return item
  }

  async remove(id: number) {
    await this.db.delete(agriculturalprograms).where(eq(agriculturalprograms.id, id))
    return { success: true }
  }
}