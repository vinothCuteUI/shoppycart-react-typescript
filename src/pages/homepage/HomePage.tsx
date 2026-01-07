import React from 'react'
import { Link } from 'react-router'

const HomePage = () => {
    return (
        <div className=''>
            <h3>Home page</h3>
            <Link to={'/products?page=1&limit=10'}>Products</Link>
        </div>
    )
}

export default HomePage
