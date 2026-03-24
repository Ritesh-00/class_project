import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {


    const Navigate = useNavigate()

    const navigate = (result)=>{
        if(result == "true"){
            console.log("done")
            Navigate('/')
        }else{
            console.log("not done")
            Navigate('/signup')
        }
    }

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const [username, setusername] = useState('')
    const [number, setnumber] = useState('')
    const [error, seterror] = useState([])

    const fields = [ email, password, username, number]

    const save = async()=>{
        const res = await fetch("http://localhost:3000/signup",{
            method : "post",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                email : email,
                password : password,
                username : username,
                number : number
            })
        })
        const data = await res.json()
        let result = data.success
        navigate(result);
    }

    const validEmail = (email)=>{
        const regex = new RegExp("/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/");
        return regex.test(email);
    }

  return (
        <div className='flex justify-center'>
    <div className='p-4 m-10 w-80 h-115 border rounded'>
        <div className='flex justify-around font-light text-lg'>
            <h1>SignUp</h1>
        </div>
        <hr />
        <form  
        onSubmit={(e)=>{
            e.preventDefault()
                if(email == '' || password == '' || username == '' || number == ''){
                    let empty = "Please fill the fields"
                    console.log(empty);
                    // let arr = [...error]
                    // arr.push(empty)
                    // seterror(arr)    
                    
                }else if(validEmail(email)){
                    let incorrect = "Incorrect Email"
                    console.log(incorrect)
                    // let arr = [...error]
                    // arr.push(incorrect)
                    // seterror(arr)
                }else if(password.length < 6){
                    let passCheck = "password should contain 6 chars"
                    console.log(passCheck);
                }else if(number.length != 10){
                    let numCheck = "number must contain 10 digits";
                    console.log(numCheck);
                }else{
                    console.log("all done")
                    // save()
                }
    }}
        className='mt-10' action="">
            <div>
                <input
                onChange={(e)=>{
                    setemail(e.target.value)
                }}
                className='w-full p-2 mt-2 border rounded' type="email" name="email" id="email" placeholder='enter email' value={email} />
            </div>
            <div>
                <input 
                onChange={(e)=>{
                    setusername(e.target.value)
                }}
                className='w-full p-2 mt-4 border rounded' type="text" name="text" id="text" placeholder='enter username' value={username} />
            </div>
            <div>
                <input
                onChange={(e)=>{
                    setpassword(e.target.value)
                }}
                className='w-full p-2 mt-4 border rounded' type="password" name="password" id="password" value={password} placeholder='enter the password' />
            </div>
            <div>
                <input 
                onChange={(e)=>{
                    setnumber(e.target.value)
                }}
                className='w-full p-2 mt-4 border rounded' type="number" name="number" id="number" value={number} placeholder='enter mobile number' />
            </div>
            <div className=' h-10'>
                    {error.map((e,idx)=>{
                        return  <h1 key={idx} className='text-red-800'>{e}</h1>
                    })}
            </div>
            <div>
                <input 
                className='w-full p-2 font-bold mt-10 border rounded' type="submit" value="SignUp" />
            </div>
            <div className ='flex justify-end '>
                <Link className='text-sm my-2 w-fit ' to = '/'>Already Have A Account</Link>
            </div>
        </form>
    </div>
    </div>
  )
}

export default SignUp