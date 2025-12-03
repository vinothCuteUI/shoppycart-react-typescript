import React, { forwardRef, useImperativeHandle, useRef, type ComponentPropsWithoutRef, type FormEvent } from 'react'

type FormProps = ComponentPropsWithoutRef<'form'> & {
    onSave: (value: unknown) => void
}

export type FormHandleProps = {
    clearForm: () => void
}

const Form = forwardRef<FormHandleProps, FormProps>(({onSave, children, ...props}: FormProps, ref) => {

    const formRef = useRef<HTMLFormElement>(null)

    useImperativeHandle(ref, () => {
        return {
            clearForm(){
                formRef.current?.reset()
            }
        }
    })

    const onFormHandleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData);
        onSave(data)

    }

    return (
        <form onSubmit={onFormHandleSubmit} ref={formRef} {...props}>  
            {children}
        </form>
    )
})

export default Form
