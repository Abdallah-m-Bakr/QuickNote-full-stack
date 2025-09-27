import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

import Home from './Pages/home/Home'
import Login from './Pages/login/Login'
import Register from './Pages/register/Register'
import Header from './components/header/Header'
import Footer from './components/footer/Footer';

function App() {
  const location = useLocation()
  const hideHeaderFooter = location.pathname === '/login' || location.pathname === '/register'


  return (
    <>
    {!hideHeaderFooter && <Header />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
    {!hideHeaderFooter && <Footer />}
    </>
  )
}

export default App
