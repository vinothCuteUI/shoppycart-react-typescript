import searchIcon from "../../assets/images/icons/search.png"

const HeaderSearch = () => {
    
    return (
        <div className='bg-[#f5f5f6] rounded-sm flex '>
            <div className='w-[35px] h-[35px] text-center content-center'>
                <img src={searchIcon} alt="search" className='inline-block w-4 ' />
            </div>
            <input type="search" className='grow h-[35px] bg-[#f5f5f6] border-[#f5f5f6] py-2 pr-4 text-[14px] text-(--text-clr-2) focus:outline-0' />
        </div>
    )
}

export default HeaderSearch
