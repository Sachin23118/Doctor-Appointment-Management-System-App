import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
<<<<<<< HEAD
import AdminContextProvider from './context/AdminContext.jsx'
import DoctorContextProvider from './context/DoctorContext.jsx'
import AppContextProvider from './context/Appcontext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <AdminContextProvider>
    <DoctorContextProvider>
      <AppContextProvider>
        <App/>
      </AppContextProvider>
    </DoctorContextProvider>
  </AdminContextProvider>
    
  </BrowserRouter>
=======
import AppContextProvider from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <AppContextProvider><App/></AppContextProvider>
    
  </BrowserRouter>,
>>>>>>> bd5e746 (add fronted)
)
