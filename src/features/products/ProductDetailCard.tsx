import type { Product, ProductItemDetail } from './ProductType'
import starIcon from "../../assets/images/icons/star.png"
import Form from '../../components/ui/Form'
import productImg1 from "../../assets/images/product-images/607b7906-5096-4abe-b552.webp"
import productImg2 from "../../assets/images/product-images/198179118f934fd899ddbbec143ae7a5.webp"
import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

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

const ProductDetailCard = (
    {
        _id, 
        name, 
        brand, 
        price, 
        finalPrice, 
        discount, 
        images, 
        rating, 
        totalReviews, 
        availableSizes
    } : ProductItemDetail) => {
    
    const [similerProduct, setSimilerProduct] = useState<Product[]>([])
    const onAddToBag = (id: string) => {
        console.log(id)
    }

    const onAddToWhishlist = (id: string) => {
        console.log(id)
    }

    const onSubmitPincode = (data: unknown) => {
        console.log(data)
    }

    useEffect(() => {
        setTimeout(() => {
            setSimilerProduct(DUMMY_PRODUCTS)
        }, 500)
    }, [])
    return (
        <div className='py-5'>   
            
            <div className='flex flex-wrap'>
                <div className='grow-0 shrink-0 w-[60%] px-5 grid grid-cols-2 gap-3 '>
                    {
                        images.length > 0 &&
                        images.map((imgItem, inx) => {
                            return (
                                <div key={inx} className={`h-[550px] bg-cover bg-top-left bg-no-repeat `} style={{backgroundImage:`url(${imgItem})`}}>
                                    
                                </div>
                            )
                        }) 
                    }
                    
                </div>
                  
                <div className='grow-0 shrink-0 w-[40%] pl-3 pr-5'>
                    <h4 className='font-semibold text-[21px] mb-1 capitalize'>{brand}</h4>
                    <p className='text-[21px] mb-1 truncate text-(--text-clr-2)'>{name}</p>

                    <div className='inline-flex gap-2 items-center border border-[#e4e4e4] rounded-sm p-2 px-1.5 mt-4'> 
                        <div className='font-semibold flex gap-2 items-center '>
                            <span className='text-[16px]/3'>{rating}</span> 
                            <img src={starIcon} alt="rating star " className='w-3 shrink-0' />
                        </div>
                        <div className='font-normal border-l pl-1 text-[16px]/3 text-(--text-clr-2)'>{totalReviews} Ratings</div>
                    </div>

                    <div className=' border-t border-[#e4e4e4] mt-4 py-4 pb-5'>
                        <span className='mr-2 text-[18px] font-medium'>
                            Rs.<span>{finalPrice}</span>
                        </span>
                        <span >
                            <span className='text-[18px] text-(--text-clr-2) font-normal mr-2'>MRP <span className='line-through '> {price}</span></span>
                            
                            <span className='font-medium text-[18px] text-(--text-clr-3)'>&#40;{discount}% OFF&#41; </span>
                        </span>
                    </div>
                    <div className='mb-8'>
                        <h4 className='text-[16px] uppercase font-medium'>Select size </h4>
                        <div className='my-4 flex flex-wrap gap-3'>
                            {
                                availableSizes.map((sz, sinx) => {
                                    return (
                                        <div key={sinx} className='flex items-center justify-center w-[50px] h-[50px] rounded-full border border-[#ccc] text-[14px] font-medium uppercase cursor-pointer hover:border-black'>
                                            <span>{sz.size}</span>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-4 mb-5'>
                        <button onClick={() => onAddToBag(_id)} className='w-60 px-6 py-3 bg-(--primary-clr) text-white rounded-sm cursor-pointer uppercase text-[14px] font-medium hover:bg-(--primary-clr-hover)'>Add to bag</button>
                        <button onClick={() => onAddToWhishlist(_id)} className='w-[150px] px-6 py-3 bg-white rounded-sm cursor-pointer uppercase text-[14px] font-medium border border-[#e4e4e4] hover:border-black'>Wishlist</button>
                    </div>

                    <div className='border-t border-[#e4e4e4] py-4'> 
                        <h3 className='text-[16px] uppercase font-medium mb-4'>Delivery Options</h3>
                        <Form onSave={onSubmitPincode} className='relative w-60'>
                            <input type="text" placeholder='Enter pincode' className='w-full h-10 p-2 py-1 border border-[#e4e4e4] rounded-sm focus: outline-0' />
                            <input type="submit" value={'Check'} className='absolute top-2.5 right-3 cursor-pointer text-(--primary-clr) text-[14px] font-medium hover:text-(--primary-clr-hover)' />
                        </Form>
                        <p className='text-[12px] text-(--text-clr-2) pt-2 mb-5'>Please enter PIN code to check delivery time & Pay on Delivery Availability</p>

                        <p className='mb-2 text-(--text-clr-1)'>100% Original Products</p>
                        <p className='mb-2 text-(--text-clr-1)'>Pay on delivery might be available</p>
                        <p className='mb-2 text-(--text-clr-1)'>Easy 14 days returns and exchanges</p>
                    </div>
                </div>
            </div>

            {/* Similer products */}
            <div className='mt-8 p-4'>
                <h3 className='text-[16px] uppercase font-medium mb-4'>Similer Products</h3>
                <div className='grid grid-cols-5 gap-2 pt-0'>
                    {
                        similerProduct.length > 0 ? 
                        (
                            similerProduct.map((item, inx) => {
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


            </div>
        </div>
    )
}

export default ProductDetailCard
