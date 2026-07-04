import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
 console.log("RightContent props =", props);
console.log("users =", props.users);
  return (
    <div id='right' className='h-full  flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-6 flex-1 '>
      
      {props.users.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default RightContent
