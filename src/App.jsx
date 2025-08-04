
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Ricks from './pages/Ricks';
import Mortys from './pages/Mortys';
import RickIcon from './assets/rick-icon.png';
import MortyIcon from './assets/morty-icon.png';
import './App.css';


function HomeScreen({ onNavigate }) {
  const phrases = [
   "WUBBA LUBBA DUB DUB!", 
    "EU SOU PICLES RIIIIICK!",
    
    "ME LIGA QUANDO TIVER UMA IDEIA DE VERDADE!",
    "MORTY, VOCÊ É UM IDIOTA EM TODAS AS REALIDADES!",
    "A REALIDADE É UM CONCEITO RELATIVO, MORTY!"
  ];
  const [randomPhrase, setRandomPhrase] = useState('');

  useEffect(() => {
    setRandomPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
  }, []);

  return (
    <div className="home-screen">
      <div className="title-container">
        <h1 className="title">Rick and Morty</h1>
        <p className="subtitle">{randomPhrase}</p>
      </div>
      
      <div className="character-grid">
        <div className="character-card" onClick={() => onNavigate('/ricks')}>
          <div className="character-circle rick-circle">
            <img src={RickIcon} alt="Rick" className="character-icon" />
          </div>
          <span className="character-name">Ricks</span>
        </div>
        
        <div className="character-card" onClick={() => onNavigate('/mortys')}>
          <div className="character-circle morty-circle">
            <img src={MortyIcon} alt="Morty" className="character-icon" />
          </div>
          <span className="character-name">Mortys</span>
        </div>
      </div>
    </div>
  );
}


function MiniNav() {
  const location = useLocation();

  return (
    <nav className="mini-navbar">
      <Link 
        to="/ricks" 
        className={`mini-nav-link ${location.pathname === '/ricks' ? 'active' : ''}`}
      >
        <img src={RickIcon} alt="Ricks" className="mini-nav-icon" />
      </Link>
      <Link 
        to="/mortys" 
        className={`mini-nav-link ${location.pathname === '/mortys' ? 'active' : ''}`}
      >
        <img src={MortyIcon} alt="Mortys" className="mini-nav-icon" />
      </Link>
    </nav>
  );
}

export default function App() {
  const [showHome, setShowHome] = useState(true);

  const handleNavigate = (path) => {
    setShowHome(false);
   
  };

  return (
    <Router>
      <div className="app-container">
        {showHome ? (
          <HomeScreen onNavigate={handleNavigate} />
        ) : (
          <>
            <MiniNav />
            <main className="content">
              <Routes>
                <Route path="/ricks" element={<Ricks />} />
                <Route path="/mortys" element={<Mortys />} />
              </Routes>
            </main>
          </>
        )}
      </div>
    </Router>
  );
}