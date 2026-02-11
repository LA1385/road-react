import React from 'react';

const InputWithLabel = ({ id, label, value, type = 'text', onInputChange }) => (


    <div>

        <label className='text-2xl font-bold' htmlFor={id}>{label}: </label>
        &nbsp;
        <input id={id}
            type={type}
            value={value}
            onChange={onInputChange} />

    </div>
);



export default InputWithLabel;
