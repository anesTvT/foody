import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className='h-24 lg:h-40 max-w-full md:h-18 flex items-center justify-between
     text-xl text-red-400 xl:px-40 lg:px-20 md:px-10 
     border-t-2 border-red-400 mt-24 '>
      <Link href="/" className='font-bold'>MASSIMO</Link>
      <p>ALL RIGHTS ARE RESERVED</p>
    </div>
  )
}

export default Footer