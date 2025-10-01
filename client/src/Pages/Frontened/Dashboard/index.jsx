import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Donordashboard from './Donordashboard'
import NGOdashboard from './NGOdashboard'

const Dashboard = () => {
  return (
    <Routes>
      <Route path="donor-dashboard" element={<Donordashboard />} />
      <Route path="ngo-dashboard" element={<NGOdashboard />} />
    </Routes>
  )
}

export default Dashboard
