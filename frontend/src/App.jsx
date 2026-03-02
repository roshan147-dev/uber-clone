import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import UserLoging from "./pages/UserLoging"
import UserSingup from "./pages/UserSingup"
import CaptainSingup from "./pages/CaptainSingup"
import CaptainLoging from "./pages/CaptainLoging"
import Start from "./pages/Start"
import UserProtectWrapper from "./pages/UserProtectWrapper"
import UserLogout from "./pages/UserLogout"
import CaptainHome from "./pages/CaptainHome"
import CaptainProtectWrapper from "./pages/CaptainProtectWrapper"

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Start />} />
        <Route path='/login' element={<UserLoging />} />
        <Route path='/signup' element={<UserSingup />} />
        <Route path='/captainSignup' element={<CaptainSingup />} />
        <Route path='/captainLogin' element={<CaptainLoging />} />
        <Route path="/home" element={
                 <UserProtectWrapper>
                   <Home />
                 </UserProtectWrapper>} />
        <Route path="/user/logout" element={
                 <UserProtectWrapper>
                   <UserLogout />
                 </UserProtectWrapper>} />
         <Route path="/captain-home" element={
          <CaptainProtectWrapper>
          <CaptainHome/>
         </CaptainProtectWrapper>}/>        
      </Routes>
    </>
  )
}

export default App
