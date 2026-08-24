import Logo from './Logo';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header__brand">
        <Logo className="header__logo" />
        <span className="header__title">Revcomp</span>
      </div>
      <nav className="header__nav">
        <a href="#top" className="header__nav-link header__nav-link--active">
          Revcomp
        </a>
        <a href="#about" className="header__nav-link">
          About
        </a>
      </nav>
    </header>
  );
}

export default Header;
