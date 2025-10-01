import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Frontened from './Pages/Frontened'
import Auth from './Pages/Auth'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/*' element={<Frontened/>}/>
      <Route path='/auth/*' element={<Auth/>}/>
    </Routes>
  )
}

export default AppRoutes
