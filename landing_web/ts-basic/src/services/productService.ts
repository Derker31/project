
import { Product } from "../models/product";
export function getProducts(): Product[] {
    return [
        {
            id: 1,
            name: "Product 1",
            price: 100
        },
        {
            id: 2,
            name: "Product 2",
            price: 200
        },
    ]
}

export function getProductById(id: number): Product | undefined {
    return getProducts().find(product => product.id === id)
}