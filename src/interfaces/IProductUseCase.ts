import { Product } from "../entities/Product.entity.ts";

export interface IProductUseCase {
  createProduct(input: any): Promise<Product>;
  updateProduct(id: number, input: any): Promise<Product>;
  getProduct(id: number): Promise<Product>;
  getProducts(limit: number, offset: number): Promise<Product[]>;
  deleteProduct(id: number): Promise<Product>;
}