import { Route, Routes } from 'react-router'


import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'
function App() {

  return (
     <>
      <Routes>
        <Route path='/' element={<Hero/>}/>
        <Route path='/hero' element={<Hero/>}/>
        <Route path='/aboutus' element={<AboutUs/>}/>
        <Route path='/contactus' element={<ContactUs/>}/>
        <Route path='/services' element={<Services/>}/>
      </Routes>
     </>
  )
}

export default App
