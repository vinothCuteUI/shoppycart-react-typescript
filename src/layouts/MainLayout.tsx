import React from 'react'
import Header from '../components/header/Header'
import { Outlet } from 'react-router'

const MainLayout = () => {
    return (
        <div className='pt-[70px]'>
            <Header />
            <Outlet />
        </div>
    )
}

export default MainLayout
