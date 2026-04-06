import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import UserProvider from './context/UserContext.jsx'
import EditResume from './components/EditResume.jsx'
import { Toaster} from "react-hot-toast"

export default function App() {
    return (
        <UserProvider>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/resume/:resumeId" element={<EditResume />} />
            </Routes>

            <Toaster toastOptions={{
                className: "", style: {
                    fontSize: "13px"
                }
            }}>

            </Toaster>
        </UserProvider>
    )
}