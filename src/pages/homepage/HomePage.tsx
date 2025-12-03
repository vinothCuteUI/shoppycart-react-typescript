import React from 'react'
import { Link } from 'react-router'

const HomePage = () => {
    return (
        <div className=''>
            <h3>Home page</h3>
            <Link to={'/products'}>Products</Link>
        </div>
    )
}

export default HomePage
