import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Featured = () => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mt-4">
      {/*c1 */}
      <div className='flex flex-col justify-center items-center rounded-3xl hover:shadow-xl transition-shadow  duration-300 ease-in-out hover:bg-gray-100'>
        <div className='mt-4'>
          <Image src="/temporary/p1.png" alt="/" width={300} height={300} className='transition-transform ease-in-out duration-500 hover:rotate-45' />
        </div>

        <div className='flex flex-col justify-center items-center text-center gap-8 mb-4'>
          <h1 className='text-3xl text-red-500 font-bold'>SICILIAN</h1>
          <p className='text-red-400 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
          <h2 className='text-2xl text-red-500 font-bold'>25.90da</h2>
          <Link href="/Menu/Product/1">
          <button className='rounded-sm bg-red-500 p-2'>Add to cart</button>
          
          </Link>
        </div>
      </div>

      {/*c2 */}
            <div className='flex flex-col justify-center items-center rounded-3xl hover:shadow-xl transition-shadow  duration-300 ease-in-out hover:bg-gray-100'>

        <div className='mt-4'>
          <Image src="/temporary/p2.png" alt="/" width={300} height={300} className='transition-transform ease-in-out duration-500 hover:rotate-45' />
        </div>

        <div className='flex flex-col justify-center items-center text-center gap-8 mb-4'>
          <h1 className='text-3xl text-red-500 font-bold'>BACON DELUXE</h1>
          <p className='text-red-400 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
          <h2 className='text-2xl text-red-500 font-bold'>25.90da</h2>
          <Link href="/Menu/Product/1">
          <button className='rounded-sm bg-red-500 p-2'>Add to cart</button>
          
          </Link>
        </div>
      </div>

      {/*c3 */}
            <div className='flex flex-col justify-center items-center rounded-3xl hover:shadow-xl transition-shadow  duration-300 ease-in-out hover:bg-gray-100'>

        <div className='mt-4'>
          <Image src="/temporary/p3.png" alt="/" width={300} height={300} className='mb-6 transition-transform ease-in-out duration-500 hover:rotate-45' />
        </div>

        <div className='flex flex-col justify-center items-center text-center gap-8 mb-4'>
          <h1 className='text-3xl text-red-500 font-bold'>BELLA NAPOLI</h1>
          <p className='text-red-400 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
          <h2 className='text-2xl text-red-500 font-bold'>25.90da</h2>
          <Link href="/Menu/Product/1">
          <button className='rounded-sm bg-red-500 p-2'>Add to cart</button>
          
          </Link>
        </div>
      </div>

    </div>
  )
}

export default Featured