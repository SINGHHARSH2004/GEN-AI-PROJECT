import React,{useState} from 'react'
import {useNavigate,Link} from "react-router";
import { useAuth } from '../hooks/useAuth';
const Register = () => {


  const navigate=useNavigate();

  const [username,setusername]=useState("")
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")
  
  const {handleRegister,loading}=useAuth()

   const handleSubmit=async(e)=>{
  e.preventDefault()
  const registered=await handleRegister({username,email,password})
  if (registered) {
    navigate("/login")
  }
  }

  if(loading){
    return (<main>  <h1>Loading....</h1></main>)
  }
  return (
     <main>  
        <div className="form-container">
          <h1>Register</h1>

          <form onSubmit={handleSubmit} >

           <div className="input-group">
              <label htmlFor="username">Username</label>
              <input
              onChange={(e)=>setusername(e.target.value)}
              type="text" id='username' name='username' placeholder='Enter your Username' />
            </div>


               <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
              onChange={(e)=>setemail(e.target.value)}
              type="email" id='email' name='email' placeholder='Enter Email Adress' />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input 
              onChange={(e)=>setpassword(e.target.value)}
              type="password" id='password' name='password' placeholder='Enter Your Password' />
            </div>


            <button className='button primary-button'>Register</button>
          </form>

          <p>Already have an Account? <Link to={"/login"}>Login</Link> </p>


        </div>
    </main>
  )
}

export default Register
