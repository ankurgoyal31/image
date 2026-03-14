import React from 'react'
import { useEffect } from 'react'
import { useState,useReducer,useMemo} from 'react'
const App = () => {
const [data, set_data] = useState([])
const [All_data, All_set_data] = useState([])
const[loader,set_loader]  = useState(true)
const[search,setsearch] = useState("")
 function Reducer(state,action) {
  console.log("call",action)
  if(action.type =="add"){
       if(state.includes(action.id)){
        let filter = state.filter((item)=>item!==action.id)
        return [...filter]
      } 
      return [...state,action.id]
      }
      return [...action]
  }
  const [state, dispatch] = useReducer(Reducer,[])
  async function get() {
    let res= await fetch("https://picsum.photos/v2/list?limit=30")
    let data  = await res.json();
    All_set_data(data)
    set_data(data)
    if(data.length>0){
      set_loader(false)
    }
  }
useEffect(() => {
get() 
}, [])

useEffect(()=>{
  const timmer = setTimeout(() => {
  const filter = All_data.filter((item)=>item.author.toLowerCase().includes(search.toLowerCase()))
console.log(filter)
if(filter.length>0){
set_data(filter)
}else{
set_data(All_data)
}
  },100);
 return ()=>clearTimeout(timmer)
},[search])
useEffect(()=>{
  if(state.length>0){
       localStorage.setItem("likes", JSON.stringify(state))
      } 
  },[state])
console.log(data)
useEffect(() => {
let get_likes = JSON.parse(localStorage.getItem("likes"))||[]
 dispatch(get_likes)
}, [])
console.log(All_data)
   return (
    <>
    <div className="hero_div">
<div className="circle"></div>
<div className="top_bar">
<input value={search} onChange={(e)=>setsearch(e.target.value)} type="text" placeholder="Search author..." />
</div>
{loader && <div class="loader"></div>} 
<div className="main">
{data.map((item)=>{
return (
<div className="container" key={item.id}>
<div className="like_you"onClick={()=>dispatch({type:"add",id:item.id})}>{state.includes(item.id) ? "❤️" : "🤍"}</div>
<img src={item.download_url} alt="" />
<h3>{item.author}</h3>
</div>
)})}
</div>
</div>
     </>
  )
}

export default App
