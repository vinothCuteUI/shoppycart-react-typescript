export type Product = {
    _id: string;
    name: string;
    brand: string;
    price: number;
    finalPrice: number;
    discount: number;
    images: string[];
    rating: number;
    totalReviews: number;
}

export type ProductSize = {
    size: string;
    available: number;
}

export type ProductItemDetail = Product & {
    availableSizes: ProductSize[]
}

export type ProductItems = {
    products: Product[]
} 