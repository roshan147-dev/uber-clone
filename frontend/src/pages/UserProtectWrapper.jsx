import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
const UserProtectWrapper = ({ children }) => {

    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    // console.log(token)
   
    // side effects such as navigation should happen inside a useEffect
    useEffect(() => {
        if (!token) {
            // token may be null/undefined; redirect after initial render
            navigate('/login')
        }

    }, [token])

    return (
        <div>
            {children}
        </div>
    )
}

export default UserProtectWrapper
