import React from 'react';
import './Home.css';
import Teams from "../Teams/teams"
import Events from "../Events/Events"
import Scoreboard from '../Scoreboard/scoreboard';
import Requests from '../Requests/requests'
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Sports Utility</h1>
        <p>Your all-in-one solution to manage sports teams, equipment, events, and more.</p>
        <a href="/AllSports" className="explore-btn">Explore All Sports</a>
      </section>
 
      {/* Features Section */}
      <section className="features">
        <h2>Key Features</h2>
        <div className="feature-cards">
          <div className="card" onClick={() => navigate('/Teams')} >
            <h3>Teams</h3>
            <p>Create, edit, and manage your teams with ease.</p>
          </div>
          {/* <div className="card" >
            <h3>Players</h3>
            <p>View player profiles and assign them to teams.</p>
          </div> */}
          <div className="card" onClick={() => navigate('/equipments')}>
            <h3>Equipments</h3>
            <p>Track available equipment and issue records.</p>
          </div>
          <div className="card" onClick={()=> navigate('/Events')}>
            <h3>Events</h3>
            <p>Schedule and manage matches or events.</p>
          </div>
          <div className="card" onClick={()=>navigate('/Scoreboard')}>
            <h3>Scoreboard</h3>
            <p>Real-time score tracking and updates.</p>
          </div>
          <div className="card" onClick={()=>navigate('/Requests')}>
            <h3>Requests</h3>
            <p>Handle equipment requests and approvals.</p>
          </div>
        </div>
      </section>
     

      {/* Theme Toggle (placeholder) */}
      <section className="theme-toggle">
        <h3>Customize Your Experience</h3>
        <button>Toggle Light/Dark Mode</button>
      </section>
    </div>
  );
}
