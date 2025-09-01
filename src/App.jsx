import { useContext,createContext, useState } from 'react'
import Navbar from '../components/navbar'
import Maincon from '../components/maincon'
import Leaverev from '../components/leaverev'
import Login from '../components/login'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import context from '../context/context'
import "./App.css"

function App() {
  const [loggedin, setloggedin] = useState(0)
  const router  = createBrowserRouter([
    {path:"/leavereview"
      ,element:<><Navbar/><Leaverev/></>
    },
    {
      path:"/",
      element:<><Navbar /><Maincon/></>
    },
    {
      path:"/login",
      element:<><Navbar /><Login/></>
    }
  ])
  return (
    <>
    <context.Provider value = {{setloggedin,loggedin}}>
    <RouterProvider router={router}/>
    </context.Provider>
    </>
    
  )
  
}

export default App
