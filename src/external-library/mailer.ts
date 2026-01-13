import { injectable } from "inversify";
import type { IMailer } from "../interfaces/IMailer.ts";

@injectable()
export class Mailer implements IMailer {
  SendMail(to: string, product: unknown): void {
    console.log("sending email");
  }

}