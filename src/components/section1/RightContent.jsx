import RightCard from "./RightCard"


const RightContent=(props)=>{
    console.log(props.tag)
    return <div  id="right" className="  flex flex-nowrap rounded-4xl gap-10 w-2/3 h-full p-4 overflow-x-auto">

{/* /* <RightCard/>
<RightCard/>
<RightCard/> 
<RightCard/>  */ }

{props.users.map(function(elem,idx){
    return <RightCard key="idx" id={idx} img={elem.img} tag={elem.tag}/>
})}
      
        </div>
}

export default RightContent