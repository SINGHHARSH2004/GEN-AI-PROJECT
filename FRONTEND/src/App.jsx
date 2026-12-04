import {RouterProvider} from 'react-router'
import {router} from './app.routes.jsx'

// importing the AuthProvider from the auth.context.jsx file to provide authentication context to the entire application
import { AuthProvider } from './features/auth/auth.context.jsx'
function App() {
 
  return (

    // Wrapping the entire application with the AuthProvider to provide authentication context to all components
   <AuthProvider>
     <RouterProvider router={router}/>
   </AuthProvider>
  )
}

export default App
