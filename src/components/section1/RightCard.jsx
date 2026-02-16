import RightcardContent from "./RightcardContent"
import Rightc from "./RightcardContent"



const RightCard = (props) => {
       console.log(props)
    return <div className="h-full shrink-0 w-80 bg-red-200 rounded-4xl bg-red-200  relative overflow-hidden">

        <img className="h-full w-full  object-cover" src={props.img} alt=""></img>
       <RightcardContent tag={props.tag} id={props.id}/>
    </div>
}


export default RightCard