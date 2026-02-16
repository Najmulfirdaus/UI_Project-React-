


const RightcardContent=(props)=>{
    console.log(props)
    return  <div className="h-full p-10 flex flex-col  justify-between w-full absolute top-0 left-0 ">

            <h2 className="bg-white rounded-full flex justify-center items-center h-12 w-12 text-2xl font-bold">{props.id+1}</h2>
            <div className="">

                <p className="text-lg text-white mb-10 leading-normal">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, dolorum!</p>
               
               <div className="flex gap-10 ">
                <button className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full">{props.tag}</button>
                <button className="bg-blue-600 text-white font-semibold px-5 py-3 rounded-full " ><i className="ri-arrow-right-line"></i></button>
</div>
            </div>
        </div>
}

export default RightcardContent