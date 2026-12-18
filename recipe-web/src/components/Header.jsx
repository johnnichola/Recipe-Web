export default function Header() {
  
    return (
        <nav class="navbar">
            <a href="#">WhatTheFork</a>

            <button class="hamburger" aria-label="Toggle navigation" aria-expanded="false">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>

            <ul class="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#">Saved</a></li>
                <li><a href="#">Surprise</a></li>
            </ul>
        </nav>
    );
}
