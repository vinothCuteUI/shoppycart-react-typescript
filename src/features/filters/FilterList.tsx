
import Checkbox from '../../components/ui/Checkbox';
import { useUrlFilter } from '../../hooks/useUrlFilter';
import type { FilterList as listProps } from './FilterType';


const FilterList = ({items, name}: listProps) => {
    const {getValues, toggleValue} = useUrlFilter()
    const selected = getValues(name)
    
    const onHandleFilter = (slug: string) => {
        toggleValue(name, slug);
    };


    return (
        <div className='p-4 border-b border-b-[#e4e4e4]'>
            <div className=''>
                <h4 className='uppercase text-[12px] font-medium mb-2'>{name}</h4>
            </div>
            <ul className='filter-list'>
                {
                    items.map((flt) => {
                        return (
                            <li key={flt._id} className='mb-1'>
                                <Checkbox id={flt._id} label={flt.name} checked={selected.includes(flt.slug)} value={flt.slug} onCheckbox={onHandleFilter} />
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default FilterList
