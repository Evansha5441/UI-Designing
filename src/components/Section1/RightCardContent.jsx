import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
<h2 className='bg-white text-xl  font-semibold rounded-full h-12 w-12 flex justify-center items-center '>
  {props.id+1}
</h2>
<div><p className='text-xl leading-relaxed text-white mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis voluptate autem laboriosam. Nisi dolore, cupiditate magnam cumque corporis ipsum, dolor nulla mollitia atque nemo, obcaecati quo id eligendi reiciendis fugiat?</p></div>
<div className='flex justify-between'>
    <button className='bg-blue-600 font-medium px-8 py-2 rounded-full text-white'>
      {props.tag}
    </button>
    <button  className='bg-blue-600 text-white font-medium px-4 py-2 rounded-full '><i className="fa-solid fa-arrow-right"></i></button>
</div>
      </div>
  )
}

export default RightCardContent
