import { ProductI } from "./product"

export interface wishlistResponse {
  status: string
  message: string
  data: ProductI[]
}
