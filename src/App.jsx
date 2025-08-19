import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListEmployeeComponent from './Component/ListEmployeeComponent'
import { HeaderComponent } from './Component/HeaderComponent'
import { FotterComponents } from './Component/FotterComponents'
import {BrowserRouter, Route,  Routes} from 'react-router-dom'
import EmployeeComponents from './Component/EmployeeComponents'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <HeaderComponent />
    <Routes>
    <Route path='/' element={<ListEmployeeComponent />}></Route>
    
    <Route path='/employees' element={<ListEmployeeComponent />}></Route>

    <Route path='/add-employee' element={<EmployeeComponents /> }></Route>

<Route path="/update-employee/:id" element={<EmployeeComponents />} ></Route>
  </Routes>
   <FotterComponents />
   </BrowserRouter>
   
    </>
  )
}

export default App
