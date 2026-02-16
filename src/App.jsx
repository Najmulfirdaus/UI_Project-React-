import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'


const App = () => {
  const users = [{
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D',
    intro: '',
    tag: 'Satisfied'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1683134150961-4c11a2d6f0bd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: '',
    tag: 'UnderServed'
  },
  {
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHJvZmVzc2lvbmFsc3xlbnwwfHwwfHx8MA%3D%3D',
    intro: '',
    tag: 'UnderBalanced'
  }]
  return <div>

    <Section1  users={users}/>
    <Section2 />
  </div>
}


export default App