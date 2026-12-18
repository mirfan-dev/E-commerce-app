
import { Toaster } from 'react-hot-toast'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Otp from './pages/Otp'
import Login from './pages/Login'
import ResetPassword from './pages/ResetPassword'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Toaster
          position="bottom-center"
          theme="dark"
        />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
           <Route path="/otp" element={<Otp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
