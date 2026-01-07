import type { Product } from './ProductType'
import { Link } from 'react-router'
import starIcon from "../../assets/images/icons/star.png"
import { apiOrigin } from '../../utils/global-methods'

const ProductCard = ({_id, name, brand, price, finalPrice, discount, images}: Product) => {
    
    return (
        <div className='w-full max-w-sm bg-white border border-[#e4e4e4] transition-all duration-300 ease-initial hover:shadow-lg'>
            <div className='relative h-[260px] flex items-center justify-center overflow-hidden'>
                <Link to={`/products/${_id}`} target='_blank' className='block w-full h-full'>
                    <img src={`${apiOrigin}/${images?.[0]}`} alt={name} className='object-cover' />
                </Link>
                <div className='absolute left-2 bottom-2 flex gap-2 items-center bg-white/70 rounded-sm p-1 px-1.5'> 
                    <div className='font-semibold flex gap-2 items-center '>
                        <span className='text-[12px]/3'>4.5</span> 
                        <img src={starIcon} alt="rating star " className='w-3 shrink-0' />
                    </div>
                    <div className='font-semibold border-l pl-1 text-[12px]/3'>500</div>
                </div>
            </div>
            <div className='bg-white p-2'>
                <Link to={`/products/${_id}`} className='block decoration-0'>
                    <h4 className='font-medium text-[14px] mb-1 capitalize'>{brand?.name}</h4>
                    <p className='text-[14px] mb-1 truncate text-(--text-clr-2)'>{name}</p>
                    <div className='font-medium text-[14px]'>
                        <span className='mr-2 text-[12px]'>
                            Rs.<span>{finalPrice}</span>
                        </span>
                        <span >
                            <span className='line-through text-[12px] text-(--text-clr-2) mr-2'>Rs.{price}</span> 
                            <span className='font-normal text-[12px] text-(--text-clr-3)'>&#40;{discount}% OFF&#41; </span>
                        </span>
                    </div>
                </Link>
                
            </div>
        </div>
    )
}

export default ProductCard
