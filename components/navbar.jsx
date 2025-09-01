import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import context from '../context/context'
import { useContext } from 'react'
const Navbar = () => {
  const [username, setusername] = useState(" ")
  let loggedin = useContext(context)
  async function getusername() {
      let c = await fetch("http://localhost:3000/usernamefetch",{method:"PUT"}) 
      let data = await c.json()
      setusername(data.username)
    }
  if(loggedin.loggedin) {
    getusername()
  }
  useEffect(() => {
    console.log(username)
    
  }, [username])
  
  return (
    <nav className = "flex flex-row  items-center px-5  bg-indigo-900 h-15 w-screen">
       <NavLink className = {(e)=> {return e.isActive?"bg-amber-300 text-black p-1 mr-2":"p-1 hover:bg-white hover:text-indigo-900 hover:font-bold mr-2"}} to = "/"> <div className="logo px-1 font-extrabold text-2xl text-gray-200">Isecure</div> </NavLink>
       <div className="end flex justify-end absolute right-3">
        <ul className = "flex flex-row justify-center items-center ">
            <li className = "sides text-2xl text-gray-200 font italic">
                <NavLink className = {(e)=> {return e.isActive?"bg-amber-300 text-black p-1 mr-2":"p-1 hover:bg-white hover:text-indigo-900 hover:font-bold mr-2"}} to = "/leavereview"><button>Leave Review</button></NavLink></li>
               <li>{loggedin.loggedin ? <div className='logincircle text-center text-md font-black border-4 border-black px-3 py-2  bg-indigo-200 rounded-full  text-black'>{username[0].toUpperCase()}</div> :  <NavLink to = "/login"><button className = "text-2xl text-gray-200 font italic p-1 hover:bg-white hover:text-indigo-900 hover:font-bold  ">Login</button></NavLink>}
            </li>
        </ul>
        </div>
    </nav>
  )
}

export default Navbar
