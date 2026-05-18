# AGENTS.md — Tubod Municipality Agriculture Information System

## Overview
Comprehensive agriculture information management system for Tubod Municipality, Surigao del Norte, designed to track farmers, crops, land parcels, and agricultural programs. The system ensures compliance with RA 9184 (Government Procurement Reform Act), RA 10173 (Data Privacy Act), and NPC guidelines for secure handling of farmer and agricultural data.

## Stack
- **Monorepo**: Turborepo + pnpm
- **Frontend**: Next.js 16 + Tailwind v4 + shadcn/ui
- **Backend**: NestJS 11 + Drizzle ORM
- **Auth**: Better Auth
- **Contracts**: oRPC + Zod
- **DB**: PostgreSQL 17

## Modules
- **Farmers** (`farmer`): First Name, Last Name, Barangay, Contact Number, Farm Size (hectares), Registration Date, Farming Type, Status
- **Crops** (`crop`): Crop Name, Variety, Planting Date, Expected Harvest Date, Area Planted (hectares), Farmer ID, Crop Status
- **Land Parcels** (`landparcel`): Parcel Number, GPS Coordinates, Area (hectares), Soil Type, Irrigation Type, Owner Farmer ID, Land Title Number
- **Agricultural Programs** (`agriculturalprogram`): Program Name, Description, Start Date, End Date, Budget Allocation, Target Beneficiaries, Program Status
- **Harvest Records** (`harvest`): Farmer ID, Crop ID, Harvest Date, Quantity (kg), Quality Grade, Market Price per kg, Additional Notes
- **Data Privacy** (`dataprivacy`): Request Type, Data Subject, Request Details, Filed Date, Status, Resolved Date, Consent Given, Breach Reported

## Commands
- `pnpm dev` — Start all apps
- `pnpm build` — Build everything
- `pnpm db:push` — Push DB schema
- `pnpm db:seed` — Seed data
- `pnpm test` — Run tests
- `pnpm lint` — Lint all

## Structure
```
├── apps/web/         # Next.js frontend
├── apps/backend/     # NestJS API
├── packages/db/      # Drizzle ORM
├── packages/auth/    # Better Auth
├── packages/contracts/ # oRPC + Zod
└── tooling/          # Shared configs
```

Always use `pnpm` (never npm/yarn).