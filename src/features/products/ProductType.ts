export type ProductSize = {
    _id:string;
    size: string;
    inStock: number;
}

export type Product = {
    _id: string;
    name: string;
    brand?: {
        _id: string;
        name: string
    };
    category?: {
        _id: string;
        name: string
    };
    price: number;
    finalPrice?: number;
    discount?: number;
    images: string[];
    stock?: ProductSize[];
    // totalReviews: number;
}



export type ProductItemDetail = Product & {
    description: string;
    stock: ProductSize[]
}

export type ProductItems = {
    products: Product[]
} 