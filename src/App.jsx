import {Routes , Route , Navigate} from 'react-router-dom'
import './App.css'
import About from './components/About/About'
import AllSports from './components/All-Sports/AllSports'
import Home from './components/Home/Home'
import Help from './components/Help/Help'
import Navbar from './components/Navbar/Navbar'
import Theme from './components/Theme/Theme'

function App() {
 

  return (
    <>
      <Navbar></Navbar>
      <Routes>
          <Route path="/Help" element={<Help></Help>}></Route>
          <Route path="/About" element={<About></About>}></Route>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/AllSports" element={<AllSports></AllSports>}></Route>
          <Route path="/Theme" element={<Theme></Theme>}></Route>
          <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </>
  )
}

export default App
