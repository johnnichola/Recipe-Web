import { useState } from 'react'; 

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
            <a href="#">WhatTheFork</a>

            <button className={`hamburger ${isOpen ? 'active' : ''}`}
             onClick={toggleMenu}
             aria-label="Toggle navigation" aria-expanded="false">
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

            <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                <li><a href="#" onClick={() => setIsOpen(false)}>Home</a></li>
                <li><a href="#" onClick={() => setIsOpen(false)}>Saved</a></li>
                <li><a href="#" onClick={() => setIsOpen(false)}>Surprise</a></li>
            </ul>
        </nav>
    );
}
