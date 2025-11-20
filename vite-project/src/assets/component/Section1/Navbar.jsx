import React from 'react'
import Botter from './Botter'

function navbar(props) {
  return (
    <div class='py-6 px-16'>
   
    <div className='flex items-center justify-between py-4 px-14'>
        <h4 className='bg-black text-white uppercase px-7 py-3 rounded-full text-xs '>Target Audience</h4>
        <button className='bg-gray-300 text-black px-4 py-1 rounded-full uppercase tracking-widest text-sm'>Digital market audience</button>
         
    </div>
<div className="mt-4">  
        <Botter users={props.users}/>
      </div>
     </div>
  )
}

export default navbar