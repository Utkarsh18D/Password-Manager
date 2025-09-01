import React from 'react'
import { useRef, useState, useEffect } from 'react'
const maincon = () => {
    let appref = useRef()
    let userref = useRef()
    let passref = useRef()
    let buttonref = useRef()
    let messageref = useRef()
    const [Passwords, setPasswords] = useState([])
    let [count, setcount] = useState(0)
    useEffect(() => {
        let a = localStorage.getItem("passwords")
        let b = JSON.parse(a)

        if (a) {
            setPasswords(b)
        }
    }, [])
    useEffect(() => {
        let a = localStorage.getItem("passwords")
        let b = JSON.parse(a)

        if (a) {
            setPasswords(b)
        }


    }, [count])
    function randomno(x) {
        return Math.floor(Math.random()*x)
    }
    let suggestpass = ()=> {
        let a = "abcdefghijklmnopqrstuvwxyz"
        let b = "!@#$%^&*"
        let pass = ""
        for(let i = 0;i<5;i++) {
            let r = randomno(26);
            pass+=a[r];
        }
        let r = randomno(b.length-1);
        pass+=b[r]

        pass+="18"
        passref.current.value = pass
        passref.current.type = "text";
    }
    let handledel = (password1) => {
        Passwords.forEach(element => {
            if(element.password === password1) {
                let index = Passwords.indexOf(element);
                Passwords.splice(index, 1);

            }
            localStorage.setItem("passwords", JSON.stringify(Passwords))
            setcount(count-1)
            console.log("itemdel")
        });

    }

    let handleedit = (password1)=> {
        Passwords.forEach(element =>  {
            if(element.password === password1) {
                appref.current.value = element.site
                userref.current.value = element.username
                passref.current.value = element.password
            }
        });
        handledel(password1)
        console.log(itemonedit)
    }
    let handlenewpassclick = () => {
        setcount(count+1)
        let Passwordscode = {
            site: "",
            username: "",
            password: ""
        }
        if(userref.current.value.length === 0) {
            console.log("error",userref.current.value)
            messageref.current.innerHTML = "Invalid username,Add some characters"
            messageref.current.style.color = "red";
            return;
        }
        if(passref.current.value.length === 0) {
            messageref.current.style.color = "red";
            console.log("error")
            messageref.current.innerHTML = "Invalid Password,Add some characterstics"
            return;
        }
        Passwordscode.site = appref.current.value
        Passwordscode.username = userref.current.value
        Passwordscode.password = passref.current.value
        Passwords.push(Passwordscode)
        localStorage.setItem("passwords", JSON.stringify(Passwords))
        appref.current.value = ""
        userref.current.value = ""
        passref.current.value = ""
        messageref.current.style.color = "white";
            messageref.current.innerHTML = "NO ERROR"
    }
    return (
        <div className=" absolute top-01 z-[-2] h-screen min-w-screen bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
            <div className="form mx-auto w-[50vw] passform flex flex-col p-9  items-center gap-[10px] relative top-10 border-5 border-indigo-900">
                <h1 className='text-indigo-900 text-2xl font-black'>Isecure</h1>
                <p className='text-indigo-950 text-2xl font-italic mb-2'>Your Own Password Manager</p>
                <input ref={appref} className="webform font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" placeholder="Site Name" type="text" name="app" id="a" />
                <br></br>
                <input ref={userref} className="usernameform font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" type="text" placeholder="Username" name="username" id="u" />
                <br></br>
                <input ref={passref} className="passwordform font-bold text-neutral-100 min-w-full bg-indigo-700 rounded-3xl p-2 pl-4" placeholder="Password" type="password" name="" id="p" />
                <div ref = {messageref} className="message text-white text-2xl mt-4"> NO ERROR </div>
                <div className="actions flex justify-around">
                <button ref={buttonref} onClick={handlenewpassclick} className="text-black border-4 rounded-md p-3 font-black mt-7 hover:bg-indigo-900 hover:text-gray-200">Add Password</button>
                <button onClick={suggestpass} className="text-black border-4 rounded-md p-3 font-black mt-7 hover:bg-indigo-900 hover:text-gray-200">Suggest Password</button>
                </div>
            </div>
            
            <br></br>
            <br />
            <br />
            <div className="passdisplay">
                <h1 className=" passheading ml-2 font-extrabold text-4xl text-indigo-900 text-center">Your Passwords</h1>
                {Passwords.length == 0 && <div className='text-center text-red-800'>No Passwords</div>}
                {Passwords.length>0 && 
                
                <table className='table12 w-[90vw]  mx-auto mt-10  rounded-md'>
                    <thead className='text-white  bg-indigo-600 border-4 border-black rounded-md'>
                        <tr>
                            <th className='px-40 py-3 border-4 border-black' >Site Name</th>
                            <th className='px-40 py-3 border-4 border-black'>Username</th>
                            <th className='px-40 py-3'>Password</th>
                        </tr>
                    </thead>
                    <tbody>

                        {Passwords.map((item, index) => {

                            return <>
                                <tr key={item.password}>
                                    <td key={item.site} className='bg-indigo-100 text-center px-40 py-3 border-4 border-black  font-medium text-md whitespace-normal break-words'>{item.site}</td>
                                    <td key={item.username} className='bg-indigo-100 text-center px-40 py-3 border-4 border-black font-medium text-md overflow-x-clip'>{item.username}</td>
                                    <td key={index} className='bg-indigo-100 text-center px-40 py-3 border-4 border-black font-medium text-md'>{item.password} <button onClick={()=> {handleedit(item.password)}} className = "cursor-pointer w-[5px] bg-red-600">edit</button><button onClick={() =>{handledel(item.password)}} className = "w-[5px] ml-[30px] cursor-pointer bg-red-600">del</button></td>
                                </tr>
                            </>
                        })
                        }
                    </tbody>
                </table>
                }
            </div>
        </div>
    )
}



export default maincon
