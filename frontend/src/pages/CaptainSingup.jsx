import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CaptainDataContext } from '../context/CaptainContext'
import axios from 'axios'

const CaptainSingup = () => {

  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [Firstname, setFirstname] = useState('')
  const [Lastname, setLastname] = useState('')
  const [vehicleColor, setvehicleColor] = useState('')
  const [vehiclePlate, setvehiclePlate] = useState('')
  const [vehicleCapacity, setvehicleCapacity] = useState('')
  const [vehicleType, setvehicleType] = useState('')

  const { captain, setCaptain } = React.useContext(CaptainDataContext)
  const submithandler = async (e) => {
    e.preventDefault()
    const newCaptain = {
      fullname: {
        firstname: Firstname,
        lastname: Lastname
      },
      email: email,
      password: password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        type: vehicleType
      }
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/registerCaptain`, newCaptain)
      if (response.status === 201) {
        const { captain: createdCaptain, token } = response.data
        setCaptain(createdCaptain)
        if (token) localStorage.setItem('token', token)
        navigate('/captain-home')
      }
    } catch (err) {
      console.log(err)
    }

    setFirstname('')
    setLastname('')
    setEmail('')
    setPassword('')
    setvehicleColor('')
    setvehiclePlate('')
    setvehicleCapacity('')
    setvehicleType('')
  }
  return (
    <div className='p-7  h-screen flex flex-col justify-between'>
      <div>
        <img className='w-20 mb-5' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s" alt="" />
        <form onSubmit={(e) => {
          submithandler(e)

        }}>
          <h3 className='text-lg font-medium mb-2'>What's your name</h3>
          <div className='flex gap-4  mb-3'>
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

            className='bg-[#eeeeee] mb-4 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            placeholder='email@example.com'
            required />

          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>

          <input

            className='bg-[#eeeeee] mb-4 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            placeholder='password' />

          <h3 className='text-lg font-medium mb-2'>Vehicle Information</h3>
          <div className="flex gap-4 mb-7">
            <input
              value={vehicleColor}
              className='bg-[#eeeeee]   w-1/2 rounded px-4 py-2 border   text-lg placeholder:text-base'
              placeholder='Vehicle-color'
              type="text"
              onChange={(e) => {
                setvehicleColor(e.target.value)
              }}
              required
            />
            <input
              value={vehiclePlate}
              className='bg-[#eeeeee]   w-1/2 rounded px-4 py-2 border   text-lg placeholder:text-base'
              placeholder='Vehicle-Plate'
              type="text"
              onChange={(e) => {
                setvehiclePlate(e.target.value)
              }}
              required
            />
          </div>
          <div className="flex gap-4 mb-7">
            <input
              value={vehicleCapacity}
              className='bg-[#eeeeee]   w-1/2 rounded px-4 py-2 border   text-lg placeholder:text-base'
              placeholder='Vehicle-Capacity'
              type="Number"
              onChange={(e) => {
                setvehicleCapacity(e.target.value)
              }}
              required
            />
            <select
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              value={vehicleType}
              onChange={(e) => {
                setvehicleType(e.target.value)
              }}
            >
              <option value="" disabled>Select Vehicle Type</option>
              <option value="car" >Car</option>
              <option value="auto" >Auto</option>
              <option value="motorcycle" >motorcycle</option>
            </select>
          </div>
          <button
            className='bg-[#111] text-white font-semibold mb-7 rounded px-4 py-2  w-full text-lg placeholder:text-base'
          >Create Captain Account </button>
        </form>
        <p className='text-center'>Already have a account ? <Link to='/captainLogin' className='text-blue-600'>Login here</Link></p>
      </div>
      <div>
        <p className='text-[10px] leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy
          Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
      </div>
    </div>
  )
}

export default CaptainSingup
