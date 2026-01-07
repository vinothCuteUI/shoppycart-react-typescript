import type { Product } from "../products/ProductType";

export type Cart = {
    _id: string;
    product: Product;
    quantity: number;
    createdAt: string;
    updatedAt: string
}

export type CartItems = {
    cartItems: Cart[]
}

export type CartReq = {
    productId: string; 
    quantity: number
}
