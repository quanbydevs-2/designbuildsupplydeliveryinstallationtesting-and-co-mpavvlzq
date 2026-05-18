import { Module } from "@nestjs/common"
import { AgriculturalProgramController } from "./agriculturalprogram.controller"
import { AgriculturalProgramService } from "./agriculturalprogram.service"

@Module({
  controllers: [AgriculturalProgramController],
  providers: [AgriculturalProgramService],
})
export class AgriculturalProgramModule {}