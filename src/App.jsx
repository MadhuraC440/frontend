import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Contacts from './components/Contacts'
import Services from './components/Services'
import About from './components/About'
import SignIn from './components/SignIn'
import Register from './components/Register'
import PhoneSignIn from './components/PhoneSignIn'
const App = () => {
 return<>
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/contact' element={<Contacts/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/sign-in' element={<SignIn/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/verification' element={<PhoneSignIn/>}/>
    </Routes>
  </BrowserRouter>
 </> 
}

export default App