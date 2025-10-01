import React from 'react'
import Header from '../../Component/Header'
import Footer from '../../Component/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contant'
import Dashboard from './Dashboard'

const Frontened = () => {
  return (
    <>
      <Routes>
        {/* Normal pages with Header + Footer */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
              <Footer />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Header />
              <About />
              <Footer />
            </>
          }
        />
        <Route
          path="/contant"
          element={
            <>
              <Header />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* Dashboard without Header + Footer */}
        <Route path="/dashboard/*" element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default Frontened
