import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
const PrivateRouter = ({children}) => {
    const { user, loading }=use(AuthContext)
   const location = useLocation();
    if(loading){
        return <p>Loding</p>
    };
    if(user && user?.email){
        return children
    }
    return <Navigate state={location?.pathname} to="/login"></Navigate>
};


export default PrivateRouter;