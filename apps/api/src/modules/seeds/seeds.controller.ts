import { Controller, NotFoundException, Post } from "@nestjs/common"
import { SeedsService } from "./seeds.service"

@Controller("api/seeds")
export class SeedsController {
  constructor(private readonly seedsService: SeedsService) {}

  @Post("run")
  async run() {
    // shortcut: endpoint mati kecuali ENABLE_SEEDS=true (tanpa env, produksi aman), upgrade: auth penuh bila perlu seed via HTTP
    if (process.env.ENABLE_SEEDS !== "true") throw new NotFoundException()
    return this.seedsService.run()
  }
}
