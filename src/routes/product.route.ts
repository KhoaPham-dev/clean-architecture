import express from 'express'
import { Container } from 'inversify';
import { INTERFACE_TYPES } from '../utils/constants';
import { Mailer } from '../external-library/mailer.ts';
import { IMailer } from '../interfaces/IMailer.ts';
import type { IMessageBroker } from '../interfaces/IMessageBroker.ts';
import { MessageBroker } from '../external-library/messageBroker.ts';
import type { IProductUseCase } from '../interfaces/IProductUseCase.ts';
import { ProductUseCase } from '../usecases/Product.usecase.ts';
import type { IProductRepository } from '../interfaces/IProductRepository.ts';
import { ProductRepository } from '../repositories/Product.repository';
import { ProductController } from '../controllers/Product.controller';

const productRoute = express.Router()

const container = new Container()

container.bind<IMailer>(INTERFACE_TYPES.Mailer).to(Mailer);
container.bind<IMessageBroker>(INTERFACE_TYPES.MessageBroker).to(MessageBroker);
container.bind<IProductUseCase>(INTERFACE_TYPES.ProductUseCase).to(ProductUseCase);
container.bind<IProductRepository>(INTERFACE_TYPES.ProductRepository).to(ProductRepository);
container.bind<ProductController>(INTERFACE_TYPES.ProductController).to(ProductController);

const controller = container.get<ProductController>(INTERFACE_TYPES.ProductController);

productRoute.get('/products', controller.list.bind(controller));
productRoute.get('/products/:id', controller.get.bind(controller));
productRoute.post('/products', controller.create.bind(controller));
productRoute.patch('/products', controller.update.bind(controller));
productRoute.delete('/products', controller.delete.bind(controller));

export { productRoute }