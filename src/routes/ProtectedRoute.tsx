import { type ReactNode } from 'react'
import { useAppSelector } from '../app/rootReducer'
import { Navigate } from 'react-router'

type ProtectedRouteProps = {
    children: ReactNode
}

const ProtectedRoute = ({children}: ProtectedRouteProps) => {
    const {user} = useAppSelector(state => state.auth);

    return user ? children : <Navigate to={'/auth/login'} />
}

export default ProtectedRoute
