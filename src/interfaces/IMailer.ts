export interface IMailer {
  SendMail(to: string, product: unknown): void;
}