import React, { Children, useContext, useEffect, useState } from 'react'
import {Navigate} from 'react-router-dom'
import { AuthContext } from '../context/authContext';



export default function ProtectRoute({children,allowedRoles=['SCHOOL']}){
    const {user,authenticated} = useContext(AuthContext)
    const [checked,setChecked] = useState(false);
    useEffect(()=>{
        setChecked(true)
    },[])
    if(checked && !authenticated) return <Navigate to={'/login'}/>
    if(checked && allowedRoles && !allowedRoles.includes(user?.role)) return <Navigate to={'/login'}/>
    if(checked)
    {
        return children;
    }
    
}










// export default function ProtectRoute({ children, allowedRoles = [] }) {
//     const { user, authenticated } = useContext(AuthContext);
//     const [checked, setChecked] = useState(false);

//     useEffect(() => {
//         setChecked(true);
//     }, []);

//     if (!checked) return null; // or a loader

//     if (!authenticated) return <Navigate to="/login" />;

//     if (allowedRoles.length > 0 && (!user || !allowedRoles.includes(user.role))) {
//         return <Navigate to="/login" />;
//     }

//     return children;
// }

