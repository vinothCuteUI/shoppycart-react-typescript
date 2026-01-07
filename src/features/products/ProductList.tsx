import React from 'react'
import type { Product } from './ProductType'
import ProductCard from './ProductCard'

type ProductProps = {
    products: Product[]
}

const ProductList = ({products}: ProductProps) => {
  return (
    <div className={`flex flex-wrap ${products.length > 3 ? 'justify-between ': 'justify-start'} gap-10 px-5`}>
        {
            products.length > 0 ? 
            (
                products.map((item, inx) => {
                    return (
                        <div key={inx} className='w-[200px] mb-4'>
                            <ProductCard {...item} />
                        </div>
                    )
                })
            )
            :
            <p>No products</p>

        }
    </div>
  )
}

export default ProductList
