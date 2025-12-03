import { BrowserRouter, Route, Routes } from 'react-router'
import AuthLayout from '../layouts/AuthLayout'
import LoginPage from '../pages/auth/LoginPage'
import SignupPage from '../pages/auth/SignupPage'
import MainLayout from '../layouts/MainLayout'
import HomePage from '../pages/homepage/HomePage'
import Products from '../pages/products/Products'
import ProductDetails from '../pages/products/ProductDetails'
import Checkout from '../pages/checkout/Checkout'
import ProtectedRoute from './ProtectedRoute'

const AppRoutes = () => {
    return (
        <BrowserRouter >
            <Routes>
                <Route path='/auth' element={<AuthLayout />}>
                    <Route path='login' element={<LoginPage />} />
                    <Route path='signup' element={<SignupPage /> } />
                </Route>
                <Route path='/' element={<MainLayout />}>
                    <Route index path='' element={<HomePage />}  />
                    <Route path='products' element={<Products />}  />
                    <Route path='product-details/:id' element={<ProductDetails />}  />
                    <Route 
                        path='checkout' 
                        element={
                            <ProtectedRoute>
                                <Checkout />
                            </ProtectedRoute>
                        } 
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes
