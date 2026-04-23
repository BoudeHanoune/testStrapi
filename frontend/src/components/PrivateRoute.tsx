import { Navigate } from "react-router-dom";
import { getToken } from "../infrastructure/tokenStorage";

interface PrivateRouteProps {
    children: React.ReactNode
}

function PrivateRoute({children}: PrivateRouteProps){
    const token = getToken()

    if(token)
        return <>{children}</>
    else
        return <Navigate to='/login' />
    
}

export default PrivateRoute