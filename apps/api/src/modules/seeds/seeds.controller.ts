import { Controller, Post } from "@nestjs/common"
import { SeedsService } from "./seeds.service"

@Controller("api/seeds")
export class SeedsController {
  constructor(private readonly seedsService: SeedsService) {}

  @Post("run")
  async run() {
    return this.seedsService.run()
  }
}
