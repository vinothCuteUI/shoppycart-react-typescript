import React, { useEffect } from 'react'
import type {  } from '../../features/products/ProductType'
import ProductDetailCard from '../../features/products/ProductDetailCard'
import { useAppDispatch, useAppSelector } from '../../app/rootReducer'
import { getProductDetails } from '../../app/product/productApi'
import { useParams } from 'react-router'
import BreadCrumb from '../../components/ui/BreadCrumb'



const ProductDetails = () => {
    const dispatch = useAppDispatch()
    const {productDetail , loading, error} = useAppSelector(state => state.product);
    const {productid} = useParams();

    useEffect(() => {
        if (!productid) return;       
        dispatch(getProductDetails(productid));
    }, [productid, dispatch]);

    return (
        <div>   
            <div className='page-header flex p-4'>
                <BreadCrumb />
            </div>
            {
                loading ? (
                    <p>Loading...</p>
                )
                :
                (
                    error ? (
                        <p>Error {error}</p>
                    ) :
                    (
                       (productDetail && <ProductDetailCard data={productDetail} />)
                    )
                )
            }
            
        </div>
    )
}

export default ProductDetails
