import { inject, injectable } from "inversify";
import type { Product } from "../entities/Product.entity.ts";
import type { IMailer } from "../interfaces/IMailer.ts";
import type { IMessageBroker } from "../interfaces/IMessageBroker.ts";
import type { IProductRepository } from "../interfaces/IProductRepository.ts";
import type { IProductUseCase } from "../interfaces/IProductUseCase.ts";
import { INTERFACE_TYPES } from "../utils/constants.ts";

@injectable()
export class ProductUseCase implements IProductUseCase {
  private productRepository: IProductRepository;
  private mailer: IMailer;
  private broker: IMessageBroker;

  constructor(
    @inject(INTERFACE_TYPES.ProductRepository) productRepository: IProductRepository,
    @inject(INTERFACE_TYPES.Mailer) mailer: IMailer,
    @inject(INTERFACE_TYPES.MessageBroker) broker: IMessageBroker
  ) {
    this.productRepository = productRepository;
    this.mailer = mailer;
    this.broker = broker;
  }
  async createProduct(input: any): Promise<Product> {
    const data = await this.productRepository.create(input);

    await this.broker.NotifyToPromotionService(data);

    return data
  }
  async updateProduct(id: number, input: any): Promise<Product> {
    const data = this.productRepository.update(id, input);
    await this.mailer.SendMail("someone@example.com", data);

    return data;
  }
  getProduct(id: number): Promise<Product> {
    throw new Error("Method not implemented.");
  }
  async getProducts(limit: number, offset: number): Promise<Product[]> {
    const data = await this.productRepository.findAll(limit, offset)

    return data
  }
  deleteProduct(id: number): Promise<Product> {
    throw new Error("Method not implemented.");
  }

}