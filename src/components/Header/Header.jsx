import wikikontaLogo from '../../assets/Wikikonta.png'
import './Header.css'

function Header() {
  return (
    <header className="hero">
      <img src={wikikontaLogo} className="hero-logo" alt="Wikikonta" />
    </header>
  )
}

export default Header
