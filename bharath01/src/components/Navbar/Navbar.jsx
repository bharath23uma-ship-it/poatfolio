import'./navbar.css';
import logo from '../../assets/logo.png'
import { Link } from 'react-scroll';
const Navbar = () => {
  return (
    <nav className='navbar'>
        <img src={logo} alt="logo" className='logo' />
        <div className='desktopmenu'>
         <Link className="desktopmenulistitem">Home</Link>
         <Link className="desktopmenulistitem">About</Link>
         <Link className="desktopmenulistitem">Portfilio</Link>
         <Link className="desktopmenulistitem">Clients</Link>

        </div>
        <button className='desktopbutton'>📞Contact Me</button>
    </nav>
  )
}

export default Navbar;