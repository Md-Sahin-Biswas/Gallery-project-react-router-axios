import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './componats/Card';
const App = () => {


  const [userData, setUserData] = useState([]);
  const [index, setindex] = useState(1);

  const getData= async()=>{
    const respons= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
    setUserData(respons.data)
  }

   useEffect (function(){
        getData()
       },[index])




  let printUserData =<h3 className='text-gray-400 text-5xs absolute top-1/2 left-1/2 tra  font-bold'> LOADING......</h3>
   if (userData. length > 0) {
          printUserData = userData.map(function(elm,idx){
            return <div key={idx}>
             <Card elm={elm}/>
            </div>
          })
        }
      
  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto'> 
       
      <div className='flex flex-wrap gap-5 h-[82%]'>
        {printUserData} 
      </div>
      <div className='flex justify-center items-center p-4 '>
        <button 
         style ={{opacity: index == 1? 0.5 :1}}
        onClick={()=>{
          if(index>1)
         setindex(index-1)
        setUserData ([])
        }}
        className='bg-amber-400 text-black rounded 
         px-4 py-2 cursor-pointer active:scale-90 mr-2'>prev</button>
         
         <h2>page{index}</h2>

        <button onClick={()=>{
        setindex(index+1)
          setUserData ([])
        }}
        className='bg-amber-400 text-black rounded  px-4 py-2 cursor-pointer active:scale-90 ml-2'>next</button>
      </div>
    </div>
  )
}

export default App
 