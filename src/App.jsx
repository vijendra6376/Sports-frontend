import {Routes , Route , Navigate} from 'react-router-dom'
import './App.css'
import About from './components/About/About'
import AllSports from './components/All-Sports/AllSports'
import Home from './components/Home/Home'
import Help from './components/Help/Help'
import Navbar from './components/Navbar/Navbar'
import Theme from './components/Theme/Theme'
import Teams from './components/Teams/teams'
import Events from './components/Events/Events'


function App() {
  return (
    <>
      <Navbar></Navbar>
      <Routes>
          <Route path="/Help" element={<Help></Help>}></Route>

          <Route path="/About" element={<About></About>}></Route>

          <Route path="/" element={<Home></Home>}></Route>

          <Route path="/AllSports" element={<AllSports/>}></Route>

          <Route path="/Teams" element={<Teams/>}></Route>

          <Route path="/Theme" element={<Theme></Theme>}></Route>

          <Route path="/Events" element={<Events/>}></Route>
          
          <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App