import React, { useContext } from 'react'
import Navbar from './Navbar.jsx';
import { UserContext } from '../context/UserContext.jsx';

export default function DashboardLayout({activeMenu, children}) {
    const {user} = useContext(UserContext);
    return (
        <div>
            <Navbar activeMenu={activeMenu} />
            {user && <div className='container mx-auto pt-4 pb-4'>{children}</div>}
        </div>
    )
}