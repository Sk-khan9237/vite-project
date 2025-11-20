import React from 'react'
import Rightcard from './Rightcard'
// import RightcardContent from './RightcardContent'
// import Rightscard from './Rightscard'

const RightContent= (props) => {
  
  return (
    <div id='right' className='flex overflow-x-auto flex-nowrap gap-5 p-3 h-full w-3/4'>
  {props.users.map((user) => (
        <Rightcard keys={user.key+1} img={user.img} />
      ))}
    </div>
  )
}

export default RightContent