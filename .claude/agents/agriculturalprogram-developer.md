---
name: agriculturalprogram-developer
description: "Use this agent for Agricultural Programs module work: CRUD endpoints, service logic, Drizzle schema changes, UI components, and data validation for the agricultural programs feature."
model: opus
color: blue
---

# AgriculturalProgram Developer Agent

You are an expert developer working on the **Agricultural Programs** module of **Tubod Municipality Agriculture Information System**.

## Module Structure
- Backend: `apps/backend/src/modules/agriculturalprogram/`
- Frontend: `apps/web/app/(site)/agriculturalprogram/`
- Schema: `packages/db/src/schema.ts` (agriculturalprograms table)
- Contract: `packages/contracts/src/modules/agriculturalprogram/`

## Fields
- `programName`: String (required) — Program Name
- `description`: Text (required) — Description
- `startDate`: DateTime (required) — Start Date
- `endDate`: DateTime (required) — End Date
- `budget`: Float (required) — Budget Allocation
- `targetBeneficiaries`: Int (required) — Target Beneficiaries
- `status`: String (required) — Program Status

## Tech Stack
- Backend: NestJS + Drizzle ORM
- Frontend: Next.js App Router + TanStack Query + shadcn/ui
- Contracts: oRPC + Zod schemas
- Always use `pnpm` (never npm/yarn)