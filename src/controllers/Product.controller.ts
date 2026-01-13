import { NextFunction, Request, Response } from "express";
import { IProductUseCase } from "../interfaces/IProductUseCase.ts";
import { inject, injectable } from "inversify";
import { INTERFACE_TYPES } from "../utils/constants.ts";

@injectable()
export class ProductController {
  private productUseCase: any;

  constructor(
    @inject(INTERFACE_TYPES.ProductUseCase) productUseCase: IProductUseCase
  ) {
    this.productUseCase = productUseCase;
  }

  async list(req: Request, res: Response, next: NextFunction) {
    const limit = parseInt(req.query.limit as string || '0')
    const offset = parseInt(req.query.offset as string || '0')
    const result = await this.productUseCase.getProducts(limit, offset)

    res.status(200).json(result)
  }

  async get(req: Request, res: Response, next: NextFunction) {
  }

  async create(req: Request, res: Response, next: NextFunction) {
    const body = req.body
    const result = await this.productUseCase.createProduct(body)

    return result
  }

  async update(req: Request, res: Response, next: NextFunction) {
  }

  async delete(req: Request, res: Response, next: NextFunction) {
  }
}