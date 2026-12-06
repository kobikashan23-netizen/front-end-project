import Socials from './Socials.jsx'

export default function Header() {
  return (
    <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
            <a className="brand" href="#home">EasyFolio</a>
            <ul className="nav-links">
                <li><a className="active" href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#resume">Resume</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#services">Services</a></li>
                <li className="dropdown">
                    <a href="#services">Dropdown</a>
                    <ul className="dropdown-menu">
                        <li><a href="#about">About</a></li>
                        <li><a href="#resume">Resume</a></li>
                        <li><a href="#portfolio">Portfolio</a></li>
                        <li><a href="#faq">Frequently Asked Questions</a></li>
                    </ul>
                </li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <Socials href="#contact" />
        </nav>
    </header>
  )
}
