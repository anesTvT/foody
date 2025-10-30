import React from 'react'
import Menu from './Menu'
import Link from 'next/link'
import Cart from './Cart'
import Image from 'next/image'

const Navbar = () => {
  const user = false;
  return (
    <div className='flex justify-between h-12 p-4 items-center border-b-2 border-b-red-400 uppercase lg:px-20 lx:px-40'>
      {/*left elements*/}
      <div className='hidden md:flex gap-4'>
        <Link href="/">HOMEPAGE</Link>
        <Link href="/Menu">MENU</Link>
        <Link href="/">CONTACT</Link>
      </div>
      {/*LOGO */}

      <div >
        <Link href="/" className='text-xl text-red-400 font-bold '>
        Massimo
        </Link>
            </div>
        <Link href="/" className='md:hidden' >
            {/*Mobile Menu */}
            <Menu />
        </Link>
      {/*left elements*/}

      <div className='hidden md:flex gap-4'>
        <div className='flex items-center justify-between gap-2 rounded bg-red-400  w-28 cursor-pointer'>
        <Image src="/phone.png" alt="/" width={10} height={10}  />
        <Link href="/">05 41995234</Link>

        </div>
        {!user ? (
          
          <Link href="/">Login</Link>
        ):(
          <Link href="/">orders</Link>
        )}
        <Link href="/"><Cart /></Link>
      </div>


      </div>
  )
}

export default Navbar