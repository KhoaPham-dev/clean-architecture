import { productRoute } from "./product.route.ts"

export const initRoutes = (app: any): void => {
  app.use('/', productRoute)
}