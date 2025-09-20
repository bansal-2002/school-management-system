import React, { Children, useContext, useEffect, useState } from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import { AuthContext } from '../../../context/authContext';




export default function Logout(){
    const {logout} = useContext(AuthContext)
    const navigate = useNavigate()






    useEffect(()=>{
        logout();
        navigate("/login")
    },[])
    return(<>Logout</>)
    
}


