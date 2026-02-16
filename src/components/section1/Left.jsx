import React from 'react'
import Arrow from './arrow'
import Hero from './hero'


const Left=()=>{

    return <div className="h-full flex flex-col justify-between w-1/3 ">
       <Hero/>  
      <Arrow/>
    </div>
     
}

export default Left