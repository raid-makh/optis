import React from 'react'

export default function TaskMarked({title,message}) {
  return (
    <div className='w-full flex items-center justify-center flex-col h-full fixed top-0 left-0 bg-white/60 z-[10000]'>
        <h1 className='font-poppins font-bold scale-x-[1.1] text-[10vw]'>{title}</h1>
        <p className='font-poppins text-[2vw] max-w-md text-center'>{message}</p>
    </div>
  )
}
