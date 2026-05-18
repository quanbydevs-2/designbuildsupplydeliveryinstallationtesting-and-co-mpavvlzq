import { oc } from "@orpc/contract"
import { farmerContract } from "./modules/farmer/farmer.contract.js"
import { cropContract } from "./modules/crop/crop.contract.js"
import { landparcelContract } from "./modules/landparcel/landparcel.contract.js"
import { agriculturalprogramContract } from "./modules/agriculturalprogram/agriculturalprogram.contract.js"
import { harvestContract } from "./modules/harvest/harvest.contract.js"
import { dataprivacyContract } from "./modules/dataprivacy/dataprivacy.contract.js"

export const contract = oc.router({
  farmer: farmerContract,
  crop: cropContract,
  landparcel: landparcelContract,
  agriculturalprogram: agriculturalprogramContract,
  harvest: harvestContract,
  dataprivacy: dataprivacyContract,
})