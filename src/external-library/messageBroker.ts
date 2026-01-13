import { injectable } from "inversify";
import type { IMessageBroker } from "../interfaces/IMessageBroker.ts";

@injectable()
export class MessageBroker implements IMessageBroker {
  NotifyToPromotionService(product: unknown): void {
    console.log("Calling message broker");

  }

}