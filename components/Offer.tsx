import React from 'react'
import Image from 'next/image'
import CountdownTimer from './CountdownTimer'
import Link from 'next/link'

const Offer = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center max-h-full bg-[url('/offerBg.png')] bg-cover bg-center gap-20 my-20  ">
      {/*text*/}
      <div className='flex flex-col justify-center items-center flex-1 gap-6 m-10'>
        <h1 className='text-4xl font-bold ml-16 md:text-6xl xl:text-8xl text-white'>Delicious Burger & French Fry</h1>
        <p className='text-sm md:text-xl text-white ml-16'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
        <CountdownTimer />
        <Link href="/Menu">
        <button className='rounded-sm bg-yellow-500 p-2'>Order Now</button>
        
        </Link>
      </div>

      {/*picture*/}

      <div className='flex-1'>
        <Image src="/temporary/p2.png" alt=":" width={500} height={500} className=' max-w-ful max-h-full ml-10' />
      </div>
    </div>
  )
}

export default Offer