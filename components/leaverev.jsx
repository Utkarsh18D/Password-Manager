
import React, { useState } from 'react'
import { useRef,useContext,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import context from '../context/context'
import "../src/App.css"
const leaverev = () => {
  const [reviews, setreviews] = useState([])
  useEffect(() => {
    let fetchdata = async ()=> {
    let c = await fetch("http://localhost:3000/reviewsfetch",{method:"PUT"})
    let d = await c.json()
    setreviews(d);
    }
    fetchdata()
  }, [])
  
  let loggedin = useContext(context)
  let errorref = useRef()
  let revref = useRef()
  let handlerev = async ()=> {
    if(!loggedin.loggedin) {
      errorref.current.innerHTML = "NOT LOGGEDIN!!"
      return;
    }
    let review = {review:revref.current.value}
    let c = await fetch("http://localhost:3000/rev",{method: "POST",
  headers: {
    "Content-Type": "application/json"
  },body:JSON.stringify(review)})

  }

  return (
    <div className = "place-items-center">
      {!loggedin.loggedin ? <div ref = {errorref} className='text-red-600 text-xl font-black mt-5'>LOGIN FIRST!!</div>:""}
      <h1 className='text-4xl font-black text-indigo-500 ml-5 mt-10'>Leave us an overall review</h1>
      <p className='text-2xl font-italic text-indigo-900 ml-5 mt-2'>Any suggestions/errors are most welcome</p>
        <div className="reviewbox flex flex-col justify-center items-center border-2 border-black rounded-l-4xl w-[70vw] m-5 p-8">
            <input ref = {revref} className="revrev font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" placeholder="Your review" type="text" name="app" id="a" />
            <button onClick={handlerev} className = "addbutton font-bold bg-indigo-900 text-white hover:bg-white hover:text-indigo-900 hover:font-bold m-7 p-5 border-2 border-black rounded-md align-middle relative">Add Review</button>
        <div className="reviews flex justify-center border-4 border-black rounded-4xl w-[50vw] bg-slate-100">
          
            <h1 className="reviewheaidng text-2xl font-black text-indigo-500 text-left relative left-7 m-0 p-0">REVIEWS</h1>
          
            <div className="m-3 mt-12 reviewbox bg-slate-400  overflow-y-auto h-[50vh]">
              {
                reviews.map((e)=> {
                  return <>
                    <div className="card bg-indigo-50 p-4 rounded-xl m-5 ">
                      <h2 className='font-black text-l'>{e.username}</h2>
                      <p className='mt-2 inline-block'>{e.review}</p>
                    </div>
                  </>
                })
              }
            </div>
        </div>
        </div>
    </div>
  )
}

export default leaverev


