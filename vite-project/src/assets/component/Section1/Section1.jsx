import React from 'react'
 import Navbar from './Navbar'

const Section1 = () => {
  const users= [
    {
      img: "https://png.pngtree.com/thumb_back/fw800/background/20240427/pngtree-portrait-of-young-software-developer-working-with-laptop-in-datacenter-image_15719448.jpg",
      key: 0,
    },
   {
    img: "https://img.freepik.com/premium-photo/portrait-successful-programmer-game-developer-coder-guy-uses-computer-laptop-work-game-design-hacker-boy-generative-ai_117038-5477.jpg?w=900",
    key: 1,
  },
   {
    img: "https://img.freepik.com/premium-photo/young-happy-professional-business-woman-employee-sitting-desk-working-laptop_1023984-68.jpg",
    key: 2,
   },
   {
   img: "https://images.picxy.com/cache/2019/7/19/08f772304c2baaa8e7c2f6c028d2a740.jpg",
   key: 3, 
  },
   {
   img: "https://coruzant.com/wp-content/uploads/2024/02/CDG_blog_post_image_01.jpg",
   key: 4, 
  },
  ]
  return (
    <div className=' h-screen w-full'>
       <Navbar users={users}/>
       </div>
  )
}

export default Section1