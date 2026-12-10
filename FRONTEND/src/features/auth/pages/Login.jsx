import React,{useState} from 'react'
import {useNavigate,Link} from "react-router";
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const {handleLogin,loading}=useAuth()
  
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")
  
  const navigate=useNavigate();


  const handleSubmit=async(e)=>{
  e.preventDefault()
   const loggedIn=await handleLogin({email,password})
   if (loggedIn) {
     navigate("/")
   }
  }


      if(loading){
        return (<main>  <h1>Loading....</h1></main>)
      }
  return (
    <main>  
        <div className="form-container">
          <h1>Login</h1>

          <form onSubmit={handleSubmit} >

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


            <button className='button primary-button'>Login</button>
          </form>

          <p>Don't have an Account? <Link to={"/register"}>Register</Link> </p>



        </div>
    </main>
  )
}

export default Login
