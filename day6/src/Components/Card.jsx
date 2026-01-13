import React from 'react'

const Card = () => {
  return (
    <div className='w-[24vw] h-80 rounded-xl p-5 text-center flex  flex-wrap flex-col items-center bg-white text-black '>
        <img className='h-20 w-20 rounded-full' src="https://images.unsplash.com/photo-1765706729877-cf69f724921b?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <h1 className='text-xl font-semibold'>zeel</h1>
        <h5 className='text-base text-blue-500 font-semibold my-3'>developer</h5>
        <p className='text-sm font-medium leading-tight'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit reiciendis mollitia error blanditiis perspiciatis dignissimos ipsa dolorem quasi quae ipsam?
        </p>
        <button className='px-4  py-2 mt-2 rounded text-xs cursor-pointer active:scale-95 bg-red-600'>submit</button>
    </div>
  )
}

export default Card