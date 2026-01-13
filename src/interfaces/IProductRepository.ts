import { Product } from "../entities/Product.entity.ts";

export interface IProductRepository {
  create(input: any): Promise<Product>;
  update(id: number, input: any): Promise<Product>;
  findOne(id: number): Promise<Product>;
  findAll(limit: number, offset: number): Promise<Product[]>;
  delete(id: number): Promise<Product>;
}