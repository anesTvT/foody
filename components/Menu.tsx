"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Cart from './Cart'

const links = [
  {id:1, title:"homepage", url:"/"},
  {id:2, title:"menu", url:"/Menu"},
  {id:3, title:"working hours", url:"/"},
  {id:4, title:"contact", url:"/"},
]

const Menu = () => {

  const [open,setOpen] = useState(false)
  const user = false;

  return (
    <div className='flex '>

    
      <div className='cursor-pointer'>
      {!open ? (
        <Image src="/open.png" alt="open"  width={20} height={20}
        onClick={()=>setOpen(true)} />

      ) : (
        
        <Image src="/close.png" alt="open"  width={20} height={20}
        onClick={()=>setOpen(false)} />
      )}

      {open && (
      <div className='text-white bg-red-400 absolute left-0 top-24 h-[calc(100vh-6rem)]
       w-full flex flex-col gap-8 items-center justify-center text-3xl z-10'>
        {links.map(item=>
          <Link href={item.url} key={item.id} onClick={()=> setOpen(false)} >{item.title}</Link>
        )}
        {user ? (
          
          <Link href="/login" onClick={()=> setOpen(false)}>orders</Link>
        ) : (
          <Link href="/" onClick={()=> setOpen(false)}>Login</Link>
          
        )} 

        <Link href="/" onClick={()=> setOpen(false)}>
        <Cart />
        
        </Link>

        
      </div>

)}
    </div>
    </div>
  )
}

export default Menu