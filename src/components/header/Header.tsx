import { Link, useNavigate } from 'react-router'
import HeaderSearchProps from '../ui/HeaderSearch'
import userIcon from "../../assets/images/icons/user.png"
import bagIcon from "../../assets/images/icons/shopping-bag.png"
import myntraSpriteIcon from "../../assets/images/MyntraWebSprite.png"
import { useAppDispatch, useAppSelector } from '../../app/rootReducer'
import { useEffect } from 'react'
import { fetchCart } from '../../app/cart/cartApi'

const Header = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const {cart} = useAppSelector(state => state.cart);

    const totalCart = cart.reduce((acc, item) => acc + item.quantity, 0)
    console.log("totalCart", totalCart)

    useEffect(() => {
        dispatch(fetchCart())
    }, [dispatch])

    return (
        <header className='bg-white shadow-md py-3 fixed top-0 left-0 w-full z-1000'>
            <div className='container mx-auto'>
                <div className='grid grid-cols-12 gap-4 items-center'>
                    <div className='col-span-3 flex items-center'>
                        <Link to={'/'} className={`inline-block w-[53px] h-[36px] bg-[position:-462px_0] bg-size-[1404px_105px]`} style={{backgroundImage:`url(${myntraSpriteIcon})`}}></Link>
                    </div>
                    <div className='col-span-6'>
                        <div className='header-search'>
                            <HeaderSearchProps />
                        </div>
                    </div>
                    <div className='col-span-3'>
                        <div className='flex flex-wrap items-center justify-end gap-4'>
                            <div className='relative text-center cursor-pointer' onClick={() => navigate('/auth/login')}>
                                <img src={userIcon} alt="user icon" className='w-[18px] inline-block' />
                                <p className='text-[12px] font-medium'>Profile</p>
                            </div>
                            <div className='relative text-center cursor-pointer' onClick={() => navigate('/checkout')}>
                                {totalCart && <span className='block min-w-5 min-h-5 bg-(--primary-clr) rounded-full text-white text-[11px]/5 absolute -top-1 -right-2 text-center '>{totalCart}</span>}
                                <img src={bagIcon} alt="cart" className='w-[18px] inline-block'/>
                                <p className='text-[12px] font-medium'>Bag</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
