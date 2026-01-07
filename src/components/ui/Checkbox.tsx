import React, { forwardRef, type ChangeEvent, type ComponentPropsWithoutRef } from 'react'

type CheckboxProps = ComponentPropsWithoutRef<'input'> & {
    id: string;
    label: string;
    onCheckbox?: (value: string) => void;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({id, label, onCheckbox, ...props}: CheckboxProps, ref) => {

    const onChangeHandle = (event: ChangeEvent<HTMLInputElement>) => {
        const node = event.target;
        onCheckbox?.(node.value)
    }

    return (
        <label htmlFor={id} className='relative pl-[25px] cursor-pointer select-none inline-block'>
            <span className="align-middle text-[13px] text-(--text-clr-2) capitalize">{label}</span>
            <input className='absolute top-0 left-0 opacity-0 invisible peer' id={id} type="checkbox" onChange={onChangeHandle} {...props} ref={ref} value={label} />
            <span aria-hidden className='
                  
                absolute left-0 top-[7px]
                w-[15px]
                h-[15px]
                rounded-xs
                border border-[#ccc]
                bg-transparent
                flex
                items-center
                justify-center
                peer-checked:border-(--primary-clr)
                peer-checked:bg-(--primary-clr)
            ' />
            <span aria-hidden className='
                w-[9px] h-[5px]
                absolute left-[3px] top-[11px]
                border-l-2 border-b-2 border-white
                -rotate-45
                opacity-0 scale-95
                pointer-events-none
                transition-all duration-150
                peer-checked:opacity-100
                peer-checked:scale-100
            ' />
        </label>
    )
})

export default Checkbox
