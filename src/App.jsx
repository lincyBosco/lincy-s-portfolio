import React, { useState, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Loader from './components/Loader'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BrowserRouter>
      {loading ? <Loader /> : <Home />}
    </BrowserRouter>
  )
}
