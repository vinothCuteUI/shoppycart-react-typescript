import FilterList from './FilterList'
import type { FilterItem } from './FilterType'

type FilterProps = {
    categories?: FilterItem[],
    brands?: FilterItem[]
}

const Filters = ({categories, brands}: FilterProps) => {
   
    return (
        <div className=''>
            <div className='p-4'>
                <h3 className='uppercase text-[16px] font-medium'>Filters</h3>
            </div>
            <div className='border border-[#e4e4e4]'>
                {categories &&  <FilterList items={categories} name="category" />}
                
                {brands && <FilterList items={brands} name="brand"/>}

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

