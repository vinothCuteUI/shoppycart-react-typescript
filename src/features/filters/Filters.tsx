import Checkbox from '../../components/ui/Checkbox'
import type { CategoriesItem } from './FilterType'


const Filters = ({categories}: CategoriesItem) => {


    return (
        <div className=''>
            <div className='p-4'>
                <h3 className='uppercase text-[16px] font-medium'>Filters</h3>
            </div>
            <div className='border border-[#e4e4e4]'>
                <div className='p-4 border-b border-b-[#e4e4e4]'>
                    <div className=''>
                        <h4 className='uppercase text-[12px] font-medium mb-2'>Categories</h4>
                    </div>
                    <ul className='filter-list'>
                        {
                            categories.map((ct) => {
                                return (
                                    <li key={ct.id} className='mb-1'>
                                        <Checkbox id={ct.id} label={ct.name} value={ct.name} />
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className='p-4 border-b border-b-[#e4e4e4]'>
                    <div className=''>
                        <h4 className='uppercase text-[12px] font-medium mb-2'>Brand</h4>
                    </div>
                    <ul className='filter-list'>
                        <li className='mb-1'>
                            <Checkbox id={"1"} label='Jeans' value="jeans" />
                        </li>
                        <li className='mb-1'>
                            <Checkbox id={"2"} label='Tshirts' value="tshirts" />
                        </li>
                        <li className='mb-1'>
                            <Checkbox id={"3"} label='Shirts' value="shirts" />
                        </li>
                        <li className='mb-1'>
                            <Checkbox id={"4"} label='Trousers' value="trousers" />
                        </li>
                        <li className='mb-1'>
                            <Checkbox id={"5"} label='Shorts' value="shorts" />
                        </li>
                        <li className='mb-1'>
                            <Checkbox id={"6"} label='Briefs' value="briefs" />
                        </li>
                        
                    </ul>
                </div>

                <div className='p-4'>
                    <div className='filter-list-hdr'>
                        <h4 className='uppercase text-[12px] font-medium mb-2'>Price</h4>
                    </div>
                    
                </div>
            </div>
            
        </div>
    )
}

export default Filters

