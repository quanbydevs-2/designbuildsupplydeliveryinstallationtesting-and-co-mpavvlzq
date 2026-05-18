import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { FarmerModule } from "./modules/farmer/farmer.module"
import { CropModule } from "./modules/crop/crop.module"
import { LandParcelModule } from "./modules/landparcel/landparcel.module"
import { AgriculturalProgramModule } from "./modules/agriculturalprogram/agriculturalprogram.module"
import { HarvestModule } from "./modules/harvest/harvest.module"
import { DataPrivacyModule } from "./modules/dataprivacy/dataprivacy.module"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    FarmerModule, CropModule, LandParcelModule, AgriculturalProgramModule, HarvestModule, DataPrivacyModule,
  ],
})
export class AppModule {}