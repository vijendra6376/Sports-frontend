import React, { useState , useEffect , useRef } from 'react'
import logo from "../../assets/react.svg"
import './Navbar.css';
import { useNavigate } from 'react-router-dom';
export default function Navbar() {
  const [isOpen , setisOpen] = useState(false);
  const toggleMenu = ()=>setisOpen(!isOpen);
   const menuRef = useRef();
  const buttonRef = useRef();
  const navigate = useNavigate();
    // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menu and navigate
  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };
  
  return (
    <div className='Navbar'>
      <div className='Left'>
        <img src={logo} alt="" className='logo' />
      </div>
      <button className='hamburger' onClick={toggleMenu}
      ref={buttonRef}
      >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
           
      </button>
      <div >
        <ul className={`Right ${isOpen ? 'active' : ''}`}>
          <li  onClick={()=> handleNavigate('/')}>Home</li>
          <li onClick={()=>handleNavigate('/AllSports')}>All Sports</li>
          <li onClick={()=>handleNavigate('/Help')}>Help</li>
          <li onClick={()=>handleNavigate('/About')}>About</li>
          {/* <li onClick={()=>handleNavigate('/Theme')}>Mode</li> */}
        </ul>
      </div>
    </div>

  )
}
