import { z } from "zod"

export const landparcelSchema = z.object({
  id: z.number(),
  parcelNumber: z.string(),
  coordinates: z.string().optional(),
  area: z.number(),
  soilType: z.string(),
  irrigationType: z.string(),
  farmerId: z.number(),
  titleNumber: z.string().optional(),
  status: z.string().default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type LandParcel = z.infer<typeof landparcelSchema>