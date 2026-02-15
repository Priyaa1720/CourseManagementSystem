import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ProtectedRoute = ({children}) => {
    // !checking if user has logged in or not
    let {user}=useContext(Auth);
    if(user){
        // ! if login is done than returning the sam component
        return children;
    }else{
        //  if not logged in than returning a navigate component
        toast.error("login First");
        return <Navigate to='/login'/>
    }
}

export default ProtectedRoute;
