import { oc } from "@orpc/contract"
import { agriculturalprogramSchema } from "./agriculturalprogram.schema.js"
import { z } from "zod"

export const agriculturalprogramContract = oc.router({
  list: oc.input(z.object({ search: z.string().optional(), status: z.string().optional(), page: z.number().default(1), limit: z.number().default(20) })).output(z.object({ data: z.array(agriculturalprogramSchema), total: z.number() })),
  getById: oc.input(z.object({ id: z.number() })).output(agriculturalprogramSchema),
  create: oc.input(agriculturalprogramSchema.omit({ id: true, createdAt: true, updatedAt: true })).output(agriculturalprogramSchema),
  update: oc.input(z.object({ id: z.number() }).merge(agriculturalprogramSchema.partial())).output(agriculturalprogramSchema),
  delete: oc.input(z.object({ id: z.number() })).output(z.object({ success: z.boolean() })),
})