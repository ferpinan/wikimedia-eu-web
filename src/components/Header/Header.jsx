import wikikontaLogo from '../../assets/Wikikonta.png'
import './Header.css'

function Header({ editCount }) {
  return (
    <header className="hero">
      <img src={wikikontaLogo} className="hero-logo" alt="Wikikonta" />
      <p className="counter">
        Gaurko egunean aldatu diren Euskerazko artikuluak {editCount} dira
      </p>
    </header>
  )
}

export default Header
