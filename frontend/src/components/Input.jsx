import React, {useId} from 'react';

const Input = React.forwardRef(function Input ({
    label,
    type = "text",
    multiline = false,
    className = "",
    ...props
}, ref) {
    const id = useId();
    const Field = multiline ? "textarea" : "input";

    return (
      <div className='w-full'>
        {label && <label className='font-semibold block mb-1' htmlFor={id}>
            {label}
            </label>}
        <Field
        type={multiline ? undefined : type}
        className={`px-3 py-2 rounded-lg bg-white focus:bg-gray-50 duration-200 border text-black outline-none w-full font-medium ${multiline ? "resize-y" : ""} ${className}`}
        ref = {ref}
        {...props} 
        id = {id}     
        />
      </div>
    )
})

export default Input