import React, { useContext, useEffect, useState } from 'react'
import { CaptainDataContext } from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const CaptainProtectWrapper = ({ children }) => {
    const navigate = useNavigate()
    const { captain, setCaptain } = useContext(CaptainDataContext)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // always read token from storage each time effect runs
        const storedToken = localStorage.getItem('token')
        // treat the string "undefined" or "null" as not present
        if (!storedToken || storedToken === 'undefined' || storedToken === 'null') {
            // if there is no valid token, force logout redirect
            navigate('/captainLogin')
            return; // no request needed
        }

        axios.get(`${import.meta.env.VITE_BASE_URL}/captains/Profile`, {
            headers: {
                Authorization: `Bearer ${storedToken}`
            }
        }).then((response) => {
            if (response.status === 200) {
                setCaptain(response.data.captain)
                setIsLoading(false)
            }
        }).catch(err => {
            console.log(err)
            // clear bad token and re-route
            localStorage.removeItem('token')
            navigate('/captainLogin')
        })
    }, [navigate])
    if (isLoading) {
        return (
            <div>Loading...</div>
        )
    }
    return (
        <>
            {children}
        </>
    )
}

export default CaptainProtectWrapper
