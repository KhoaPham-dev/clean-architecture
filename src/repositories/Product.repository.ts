import type { Pool } from "pg";
import { Product } from "../entities/Product.entity.ts";
import type { IProductRepository } from "../interfaces/IProductRepository.ts";
import { pgClient } from "../utils/pg.ts";
import { injectable } from "inversify";

@injectable()
export class ProductRepository implements IProductRepository {
  private client: Pool
  constructor() {
    this.client = pgClient();
  }

  async create(input: any): Promise<Product> {
    const values = [input.name, input.description, input.stock, input.price, input.id]
    const res = await this.client.query(`
      INSERT INTO products
      (name, description, stock, price, id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `, values)

    return res.rows[0] as unknown as Product
  }
  update(id: number, input: any): Promise<Product> {
    throw new Error("Method not implemented.");
  }
  findOne(id: number): Promise<Product> {
    throw new Error("Method not implemented.");
  }
  async findAll(limit: number, offset: number): Promise<Product[]> {

    const res = await this.client.query(
      `
      SELECT * from products
      LIMIT $1
      OFFSET $2
      `,
      [limit, offset]
    )

    const data: Product[] = []
    for (const row of res.rows) {
      const product = new Product(
        row.name,
        row.description,
        row.stock,
        row.price,
        row.id
      )
      data.push(product)
    }

    return data
  }
  delete(id: number): Promise<Product> {
    throw new Error("Method not implemented.");
  }

}