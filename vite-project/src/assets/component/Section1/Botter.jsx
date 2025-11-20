import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Botter=(props) => {
  return (
    <div className=' mt-4 flex item-center gap-7 text-white h-[70vh] py-2 px-16'>
        <LeftContent />
        <RightContent users={props.users}/> 
    </div>

  )
}

export default Botter