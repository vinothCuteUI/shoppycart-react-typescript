import React, { forwardRef, type ComponentPropsWithoutRef } from 'react'

type InputProps = {
    id: string;
    label: string;
} & ComponentPropsWithoutRef<'input'>;

const Input = forwardRef<HTMLInputElement, InputProps>(({id, label, ...props}: InputProps, ref) => {
    return (
        <div className='form-group mb-2'>
            <label htmlFor={id} className='form-label'>{label}</label>
            <input id={id} className='form-control' {...props} ref={ref} />
        </div>
    )
})

export default Input
