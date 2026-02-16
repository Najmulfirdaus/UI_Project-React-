import React from 'react'
import Left from './left'
import RightContent from './RightContent'
// import Right from './RightContent'


const Page1content=(props)=>{

    return <div className="py-10 flex gap-10 items-center px-18 h-[90vh] ">

      <Left/>
      <RightContent users={props.users} />
    </div>
}

export default Page1content