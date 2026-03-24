import React, { useEffect, useState } from 'react'
import {data, Link, useNavigate} from 'react-router-dom'

const Login = () => {

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const [error, seterror] = useState('')
    
    const Navigate = useNavigate()

    const navigate = (result)=>{
        if(result == "true"){
            Navigate('/home')
        }else{
            seterror('wrong credentails')
            Navigate('/')
        }
    }

        const check = async()=>{
            try {
                const res = await fetch('http://localhost:3000/', {
                    method : 'POST',
                    headers : {
                        "Content-Type" : "application/json"
                    },
                    body : JSON.stringify({
                        email : email,
                        password : password
                    })
                })
                const data = await res.json()
                const result = data.success
                console.log(result)
                navigate(result)
                
            } catch (error) {
                console.log(error)
            }
        }
            

  return (
    <div className='flex justify-center'>
    <div className='p-4 m-10 w-80 h-87 border rounded'>
        <div className='flex justify-around font-light text-lg'>
            <h1>Login</h1>
        </div>
        <hr />
        <form
        onSubmit={(e)=>{
            e.preventDefault()
            check()
        }}
        className='mt-10' action="">
            <div>
                <input
                onChange={(e)=>{
                    setemail(e.target.value)
                }}      
                className='w-full p-2 mt-2 border rounded' type="email" name="email" id="email" value={email} placeholder='enter email' />
            </div>
            <div>
                <input 
                onChange={(e)=>{
                    setpassword(e.target.value)
                }}      
                 className='w-full p-2 mt-4 border rounded' type="password" name="password" id="password" value={password} placeholder='enter the password' />
            </div>
            <div className='pt-4 h-10'>
                <h1 className='text-red-800 font-normal'>{error}</h1>
            </div>
            <div>
                    <input className='w-full p-2 font-bold mt-11 border rounded' type="submit" value="Login" />
            </div>
            <div className ='flex justify-end '>
                <Link className='text-sm my-2 w-fit ' to = '/signup'>Create A New Account</Link>
            </div>
        </form>
    </div>
    </div>
  )
}

export default Login