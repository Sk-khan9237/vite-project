import React from 'react'

const Rightcard = (props) => {
  return (
    <div className=' h-80 shrink-0 overflow-hidden w-40 rounded-2xl relative'>
        <img className='h-full w-full object-cover rounded-2xl' src={props.img} alt="" />
        <div className='absolute top-3 left-3 text-white flex flex-col  '>
             <h2 className='bg-white text-black w-6 pl-2 rounded-full '>{props.keys}</h2>
            <p className='pt-35 text-sm '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque tempore labore sapiente.</p>
            <button className=' bg-blue-500 text-white rounded-full  w-31 '>Satisfied</button>
        </div>
    </div>
  )
}

export default Rightcard