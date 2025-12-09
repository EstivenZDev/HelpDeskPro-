import React from 'react'

interface ButtonProps {
    content: string;
    onclick: () => void;
}

export const Button = ({content, onclick}:ButtonProps) => {
    return (
        <button className='bg-black text-white rounded-md w-full p-2' onClick={onclick}>{content}</button>
    )
}
