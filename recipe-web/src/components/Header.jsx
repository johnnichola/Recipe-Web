export default function Header() {
  
    return (
        <nav className="navbar">
            <a href="#">WhatTheFork</a>

            <button className="hamburger" aria-label="Toggle navigation" aria-expanded="false">
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

            <ul className="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#">Saved</a></li>
                <li><a href="#">Surprise</a></li>
            </ul>
        </nav>
    );
}
