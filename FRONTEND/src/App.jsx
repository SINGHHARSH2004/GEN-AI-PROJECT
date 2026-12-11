import {RouterProvider} from 'react-router'
import {router} from './app.routes.jsx'

// importing the AuthProvider from the auth.context.jsx file to provide authentication context to the entire application
import { AuthProvider } from './features/auth/auth.context.jsx'

import {InterviewProvider} from "./features/interview/interview.context.jsx"
function App() {
 
  return (

    // Wrapping the entire application with the AuthProvider to provide authentication context to all components
   <AuthProvider>
    <InterviewProvider>
       <RouterProvider router={router}/>
    </InterviewProvider>
   </AuthProvider>
  )
}

export default App
