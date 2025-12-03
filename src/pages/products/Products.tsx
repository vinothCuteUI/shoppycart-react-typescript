import React, { useEffect, useState } from 'react'
import Filters from '../../features/filters/Filters'
import type { Categories } from '../../features/filters/FilterType'
import type { Product } from '../../features/products/ProductType'
import productImg1 from "../../assets/images/product-images/607b7906-5096-4abe-b552.webp"
import productImg2 from "../../assets/images/product-images/198179118f934fd899ddbbec143ae7a5.webp"
import ProductList from '../../features/products/ProductList'

const DUMMY_CATEGORIES: Categories[] = [
    {
        id: "nasdd4f6gd4fh6d4",
        name: 'jeans'
    }
]

const DUMMY_PRODUCTS: Product[] = [
    {
        _id: "as4f65s4gsca54654sfgg",
        name: 'Pure Cotton Co-ord Set',
        brand: 'levis',
        price: 3699,
        finalPrice: 1886,
        discount: 49,
        images: [productImg1],
        rating: 4.5,
        totalReviews: 50,
    },
    {
        _id: "5ffd4fg65sd4fsd7h89fhd1514",
        name: 'Printed Pure Cotton T-shirt',
        brand: 'levis',
        price: 1099,
        finalPrice: 604,
        discount: 45,
        images: [productImg2],
        rating: 4.3,
        totalReviews: 42,
    }
]

const Products = () => {

    const [products, setProducts] = useState<Product[]>([])

    useEffect(() => {
        setTimeout(() => {
            setProducts(DUMMY_PRODUCTS)
        }, 1000)
    }, [])

    return (
        <div className='flex flex-wrap'>
            <div className='w-[220px]'>
                <Filters categories={DUMMY_CATEGORIES} />
            </div>
            <div className='grow'>
                <div className='p-4'>
                    <h3 className='font-medium uppercase'>My Store</h3>
                </div>
                <ProductList products={products} />
            </div>
        </div>
    )
}

export default Products
