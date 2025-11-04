
import React from 'react'

type Props = {
    children:React.ReactNode
}

export default function BoxText({children}: Props) {
  return (
    <>
     <h1 className='border-2 px-4 w-fit rounded-lg bg-gray-100 py-1 text-[#f68967] font-bold'>
    {children}
     </h1> 
    </>
  )
}
