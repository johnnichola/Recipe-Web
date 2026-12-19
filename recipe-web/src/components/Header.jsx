import { useState } from 'react'; 
import { Link } from 'react-router-dom';
/* 
    EASTER EGG:
    I HOPE we don't have this next semester please. React useStates, useEffect are all super complicated to use.
    I don't normally go for AI as I want to debug everything on my own but this one made me use Gemini :(
 */

export default function Header() {
  
    const [isOpen, setIsOpen] = useState(false); // I hope next class, we don't have this lol
    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="navbar">
            <Link to='/'>WhatTheFork</Link>

            <button 
             className={`hamburger ${isOpen ? 'active' : ''}`}
             onClick={toggleMenu}
             aria-label="Toggle navigation" aria-expanded="false">
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

            <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                <li><Link to='/' onClick={() => setIsOpen(false)}>Home</Link></li>
                <li><Link to='/saved' onClick={() => setIsOpen(false)}>Saved</Link></li>
                <li><Link to='/surprise' onClick={() => setIsOpen(false)}>Surprise</Link></li>
            </ul>
        </nav>
    );
}
