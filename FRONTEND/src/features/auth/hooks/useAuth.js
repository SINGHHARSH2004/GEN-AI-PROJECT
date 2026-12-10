import {useContext,useEffect} from 'react'
import { AuthContext } from '../auth.context'

import{login,register,logout,getMe} from '../services/auth.api'

export const useAuth=()=>{
    // Using the useContext hook to access the authentication context provided by the AuthProvider. This allows components to access and manipulate authentication-related state, such as the current user and loading status.
    const  context=useContext(AuthContext)

    // Destructuring the context object to extract the user, setUser, loading, and setLoading values. These values are used to manage the authentication state within the application.
    const {user,setUser,loading,setLoading}=context

const handleLogin=async({email,password})=>{
    setLoading(true) 
    try{  
        const data=await login({email,password})
        setUser(data.user)
        return true
    }
    catch(err){
        return false
    }finally{
        setLoading(false)
    }
}


const handleRegister=async({username,email,password})=>{
    setLoading(true)
   try{
     const data=await register({username,email,password})
    setUser(data.user)
    return true
   }catch(err){
    return false
   }
   finally{
    setLoading(false)
   }
}

const handleLogout=async()=>{
    setLoading(true)
    try{
        const data=await logout()
        setUser(null)
    }catch(err){

    }
    finally{
        setLoading(false)
    }
}

useEffect(()=>{
        const getAndSetUser=async()=>{
            try{
                const user=await getMe()
                setUser(user)
            }catch(error){
                console.error("Error fetching user:", error)
            }finally{
                setLoading(false)
            }
        }

        getAndSetUser()
    },[])

return{user,loading,handleLogin,handleRegister,handleLogout}
}