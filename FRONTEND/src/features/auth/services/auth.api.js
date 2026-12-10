/** Auth API functions
 * This file contains functions for user authentication, including registration, login, logout, and fetching the current user's information. Each function interacts with the backend API using axios to send HTTP requests and handle responses.
 * 
 */

// to create a new user we will use the register function which will take in the username, email and password and send a post request to the backend api to create a new user. The response will be returned to the frontend.

import axios from "axios";

// Creating an instance of axios with a base URL and enabling credentials to be sent with requests. This allows for easier management of API requests and ensures that cookies are included in requests for authentication purposes.
const api=axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true,   
})

// Function to register a new user  
export async function register({ username, email, password }) {
  try {
    // Sending a POST request to the backend API to register a new user
    const response = await api.post(
      "/api/v1/auth/register",
      {
        username,
        email,
        password,
      },
    //   {
    //     // This option allows the browser to send cookies along with the request, which is necessary for maintaining sessions and authentication states.
    //     withCredentials: true,
    //   },
    );
    // Returning the response data from the backend API to the frontend
    return response.data;
  } catch (err) {
    console.log(err);
  }
}


export async function login({ email, password }) {
        try{
            const response=await api.post("/api/v1/auth/login",{
                email,
                password
            }
            );
            return response.data;
        } catch (err) {
            console.log(err);
        }
}


export async function logout(){
    try{
        const response=await api.get("/api/v1/auth/logout",{
           
        });
        return response.data;
    } catch (err) {
        console.log(err);
    }
}

export async function getMe(){
    try{
        const response=await api.get("/api/v1/auth/me",{
          
        });
        return response.data;
    } catch (err) {
        console.log(err);
    }
}