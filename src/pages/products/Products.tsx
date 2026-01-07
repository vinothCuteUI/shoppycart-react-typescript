import React, { useEffect, useMemo } from 'react'
import Filters from '../../features/filters/Filters'
import ProductList from '../../features/products/ProductList'
import { useAppDispatch, useAppSelector } from '../../app/rootReducer'
import { getCategories } from '../../app/category/categoryApi'
import { getBrands } from '../../app/brand/brandApi'
import { getProducts } from '../../app/product/productApi'
// import { useSearchParams } from 'react-router'
import { useUrlFilter } from '../../hooks/useUrlFilter'
import BreadCrumb from '../../components/ui/BreadCrumb'


const Products = () => {
    const dispatch = useAppDispatch();
    const {categories} = useAppSelector(state => state.category)
    const {brands} = useAppSelector(state => state.brand)
    const {products} = useAppSelector(state => state.product)
    const {searchParams} = useUrlFilter();
    const getCurrentUrlParams = useMemo(()=> Object.fromEntries(searchParams.entries()), [searchParams]);

    useEffect(() => {
        dispatch(getCategories())
        dispatch(getBrands())
        if(Object.keys(getCurrentUrlParams).length > 0){
            dispatch(getProducts({...getCurrentUrlParams}))
        }else{
            dispatch(getProducts({page: 1, limit: 10}))
        }
    }, [dispatch, getCurrentUrlParams])



    return (
        <>
            <div className='page-header flex p-4'>
                <BreadCrumb />
            </div>
            <div className='flex'>
                <div className='w-[220px] shrink-0'>
                    <Filters categories={categories} brands={brands} />
                </div>
                <div className='grow'>
                    <div className='p-4'>
                        <h3 className='font-medium uppercase'>My Store</h3>
                    </div>
                    <ProductList products={products} />
                </div>
            </div>
        </>
        
    )
}

export default Products
