import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { UserDataContext } from '../context/UserContext'

const UserSingup = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [Firstname, setFirstname] = useState('')
  const [Lastname, setLastname] = useState('')
  const [UserData, setUserData] = useState({})

  const navigate = useNavigate()
  // context value is provided as an array [user, setUser]
  const [user, setUser] = React.useContext(UserDataContext)

  const submithandler = async (e) => {
    e.preventDefault()
    const newUser = {
      fullname: {
        firstname: Firstname,
        lastname: Lastname
      },
      email: email,
      password: password
    }

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, newUser)
    // console.log(response)
    if (response.status === 201) {
      const data = response.data
      localStorage.setItem('token', data.token)
      // console.log(data)

      setUser(data.user)
      navigate('/home')
    }
    // setUserData(newUser)
    // console.log(newUser)

    setFirstname('')
    setLastname('')
    setEmail('')
    setPassword('')
  }
  return (
    <div className='p-7  h-screen flex flex-col justify-between'>
      <div>
        <img className='w-20 mb-5' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s" alt="" />
        <form onSubmit={(e) => {
          submithandler(e)

        }}>
          <h3 className='text-lg font-medium mb-2'>What's your name</h3>
          <div className='flex gap-4  mb-5'>
            <input

              className='bg-[#eeeeee]    w-1/2 rounded px-4 py-2 border  text-lg placeholder:text-base'
              type="text"
              placeholder='First name'
              value={Firstname}
              onChange={(e) => {
                setFirstname(e.target.value)
              }}
              required />

            <input
              className='bg-[#eeeeee]   w-1/2 rounded px-4 py-2 border   text-lg placeholder:text-base'
              type="text"
              placeholder='Last name'
              value={Lastname}
              onChange={(e) => {
                setLastname(e.target.value)
              }}
              required />
          </div>
          <h3 className='text-lg font-medium mb-2'>What's your email</h3>
          <input

            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            placeholder='email@example.com'
            required />

          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>

          <input

            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            placeholder='password' />

          <button
            className='bg-[#111] text-white font-semibold mb-7 rounded px-4 py-2  w-full text-lg placeholder:text-base'
          >Create account</button>
        </form>
        <p className='text-center'>Already have a account ? <Link to='/login' className='text-blue-600'>Login here</Link></p>
      </div>
      <div>
        <p className='text-[10px] leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy
          Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
      </div>
    </div>
  )
}

export default UserSingup
