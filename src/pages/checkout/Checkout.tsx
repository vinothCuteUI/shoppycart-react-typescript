import React from 'react'
import { Link } from 'react-router'
import { useAppSelector } from '../../app/rootReducer'
import { apiOrigin } from '../../utils/global-methods';

const Checkout = () => {
    const {cart} = useAppSelector(state => state.cart);

    return (
        <div className='w-[1020px] mx-auto'>   
            
            <div className='flex flex-wrap mt-4'>
                <div className='grow pr-4' style={{borderRight:'solid 1px #ccc'}}>
                    <h3 className='uppercase font-medium mb-4'>Selected cart</h3>
                    <div className=''>
                        {
                            cart.length > 0 &&
                            (
                                cart.map((cartItem) => (
                                    <div className='w-full flex p-3 mb-4 bg-white border border-[#e4e4e4] transition-all duration-300 ease-initial'>
                                        <div className='relative w-[120px] h-[160px] flex items-center justify-center overflow-hidden'>
                                            <Link to={`/products`} target='_blank' className='block w-full h-full'>
                                                <img src={`${apiOrigin}/${cartItem?.product?.images?.[0]}`} alt={''} className='w-full h-full object-cover' />
                                            </Link>
                                        </div>
                                        <div className='bg-white p-2'>
                                            <Link to={`/products/`} className='block decoration-0'>
                                                <h4 className='font-medium text-[14px] mb-1 capitalize'>{'Levis'}</h4>
                                                <p className='text-[14px] mb-1 truncate text-(--text-clr-2)'>{cartItem?.product?.name}</p>
                                            </Link>
                                            <div className='flex gap-4 mt-4 mb-3'>
                                                <select className='bg-gray-100 font-semibold rounded-sm text-[14px] min-w-20 h-[25px] px-1 border focus:border-[#777] focus:outline-0' 
                                                style={{
                                                    border:'0',
                                                }}>
                                                    <option value="s">S</option>
                                                    <option value="m">M</option>
                                                    <option value="l">L</option>
                                                    <option value="xl">XL</option>
                                                    <option value="xxl">XXL</option>
                                                </select>
                                                <div className='bg-gray-100 flex font-semibold rounded-sm overflow-hidden'
                                                style={{
                                                    border:'0',

                                                }}>
                                                    <span className='text-[14px] w-[30px] h-[25px] text-center content-center '>Qty</span>
                                                    <select className=' rounded-tr-sm rounded-br-sm text-[14px] min-w-10 h-[25px] px-1 focus:border-[#777] focus:outline-0' 
                                                    style={{
                                                        borderLeft:'solid 1px #eee',
                                                    }}>
                                                        <option value="1">1</option>
                                                        <option value="2">2</option>
                                                        <option value="3">3</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className='font-medium text-[14px]'>
                                                <span className='mr-2 text-[12px]'>
                                                    ₹<span>{cartItem?.product?.finalPrice}</span>
                                                </span>
                                                <span >
                                                    <span className='line-through text-[12px] text-(--text-clr-2) mr-2'>₹{cartItem?.product?.price}</span> 
                                                    <span className='font-normal text-[12px] text-(--text-clr-3)'>&#40;{cartItem?.product?.discount}% OFF&#41; </span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>)
                                )
                            )
                        }
                        
                    </div>
                </div>


                <div className='w-[250px] pl-4'>
                    <h4 className='text-[12px] font-bold uppercase text-[#777] mb-3'>PRICE DETAILS &#40;1 item&#41;</h4>   
                    <div>
                        <div className='flex justify-between text-xs text-[#555] mb-2'>
                            <span>Total MRP</span>
                            <span><span className="">₹</span>2,495</span>
                        </div>  
                        <div className='flex justify-between text-xs text-[#555] mb-2'>
                            <span>Discount on MRP</span>
                            <span><span>-</span><span className="">₹</span>1,697</span>
                        </div>  
                        <div className='flex justify-between text-xs text-[#555] mb-2'>
                            <span>Coupon Discount</span>
                            <span> Apply Coupon</span>
                        </div>   
                        <div className='flex justify-between text-xs text-[#555] mb-2'>
                            <span>Platform Fee</span>
                            <span className=''><span></span><span className="">₹</span>23</span>
                        </div>   
                    </div>  
                    
                    <div className='flex justify-between py-2 text-sm font-bold text-[#333] mb-4' style={{borderTop:'solid 1px #ccc'}}>
                        <span>Total Amount</span>
                        <span><span></span><span className="">₹</span>821</span>
                    </div>
                    <button className='w-full px-6 py-2 bg-(--primary-clr) text-white rounded-sm cursor-pointer uppercase text-[14px] font-medium hover:bg-(--primary-clr-hover)'>Place order</button>
                </div>
            </div>
        </div>
    )
}

export default Checkout
