import React from 'react'
import { useRef,useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import context from '../context/context'
import "../src/App.css"
const login = () => {
  const navigate = useNavigate()
  let loggedin = useContext(context)
    console.log(loggedin.loggedin)
    let handleclick = async ()=> {
        let data = {
            "email":refemail.current.value,
            "username":username.current.value,
            "password":passref.current.value
        }
        let c = await fetch("http://localhost:3000/add",{method: "POST",
  headers: {
    "Content-Type": "application/json"
  },body:JSON.stringify(data)})
        if(c.status == 200){
            loggedin.setloggedin(loggedin = 1)
            console.log("Success")
            navigate("/");
        }
    }
    let refemail = useRef()
    let username = useRef()
    let passref= useRef()
    
  return (
    <div className = "w-[60vw] mx-auto border-8 border-black flex justify-center items-center mt-20 h-[70vh]">
      <div className="questions flex flex-col gap-10 justify-center items-center  w-[50vw] p-20">
        <h1 className=" passheading ml-2 font-extrabold text-4xl text-indigo-900 text-center">Login</h1>
        <input  ref=  {refemail} className="email font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" placeholder="Email" type="email" name="" id="p" />
        <input ref = {username} className="username font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" placeholder="Username" type="text" name="" id="p" />
        <input ref = {passref} className="password font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" placeholder="Password" type="password" name="" id="p" />
        <button onClick={()=> {
            handleclick()
        }} className="text-black border-4 rounded-md p-3 font-black mt-7 hover:bg-indigo-900 hover:text-gray-200">Add Password</button>
      </div>
    </div>
  )
}

export default login
