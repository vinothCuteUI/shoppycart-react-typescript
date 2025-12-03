import React from 'react'
import type {  } from '../../features/products/ProductType'
import ProductDetailCard from '../../features/products/ProductDetailCard'
import productImg1 from "../../assets/images/product-images/larg-img-1-1.jpg"
import productImg2 from "../../assets/images/product-images/larg-img-1-2.jpg"
import productImg3 from "../../assets/images/product-images/larg-img-1-3.jpg"

const DUMMY_PRODUCT = {
    _id: "as4f65s4gsca54654sfgg",
    name: 'Pure Cotton Co-ord Set',
    brand: 'levis',
    price: 3699,
    finalPrice: 1886,
    discount: 49,
    images: [productImg1, productImg2, productImg3],
    rating: 4.5,
    totalReviews: 50,
    availableSizes: [
        {
            size: "s",
            available: 2
        },
        {
            size: "m",
            available: 2
        },
        {
            size: "l",
            available: 2
        },
        {
            size: "xl",
            available: 2
        },
        {
            size: "xxl",
            available: 2
        }
    ]
}

const ProductDetails = () => {

    return (
        <div>   
            <ProductDetailCard {...DUMMY_PRODUCT} />
        </div>
    )
}

export default ProductDetails
