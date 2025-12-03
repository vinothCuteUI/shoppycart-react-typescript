import React from 'react'
import type { Product } from './ProductType'
import ProductCard from './ProductCard'

type ProductProps = {
    products: Product[]
}

const ProductList = ({products}: ProductProps) => {
  return (
    <div className='grid grid-cols-4 gap-4 p-4 pt-0'>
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
            <p>No peoducts</p>

        }
    </div>
  )
}

export default ProductList
