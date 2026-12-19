
import { Toaster } from 'react-hot-toast'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Otp from './pages/Otp'
import Login from './pages/Login'
import ResetPassword from './pages/ResetPassword'
import ChatBotPanel from './pages/ChatBotPanel'
import { FiMessageSquare } from 'react-icons/fi'
import { useState } from 'react'
import UserProvider from './context/user.provide'

function App() {
  
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <BrowserRouter>
        <UserProvider>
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
         <div className="fixed bottom-5 right-5 z-50">
            {chatOpen ? (
              <ChatBotPanel onClose={() => setChatOpen(false)} />
            ) : (
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-lg transition-transform hover:scale-105"
                aria-label="Open AI Store Assistant"
              >
                <FiMessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">AI Assistant</span>
              </button>
            )}
          </div>
          </UserProvider>
      </BrowserRouter>
    </>
  )
}

export default App
