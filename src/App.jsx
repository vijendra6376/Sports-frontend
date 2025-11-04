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
import Requests from './components/Requests/requests'
import Scoreboard from './components/Scoreboard/scoreboard'
import Equipment from './components/Equipments/Equipment'

function App() {
  return (
    <>
      {/* <Navbar></Navbar> */}
      <Routes>
          <Route path="/Help" element={<Help></Help>}></Route>
          <Route path="/About" element={<About/>}></Route>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/AllSports" element={<AllSports></AllSports>}></Route>
          <Route path="/Theme" element={<Theme></Theme>}></Route>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/Teams" element={<Teams/>}></Route>
          <Route path="/Events" element={<Events/>}></Route>
          <Route path="/Scoreboard" element={<Scoreboard/>}></Route>
          <Route path="/Requests" element={<Requests/>}></Route>
          <Route path="/equipments" element={<Equipment/>}></Route>
          <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App