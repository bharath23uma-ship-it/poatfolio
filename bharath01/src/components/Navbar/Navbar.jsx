import './navbar.css';
import logo from '../../assets/logo.png'
import { Link } from 'react-scroll';
import menu from '../../assets/menu.png';
import { useState } from 'react';
const Navbar = () => {
  const [showmenu , setshowmenu] = useState(false);
  return (
    <nav className='navbar'>
       <h1 className="bharath">Bk.</h1>
        <div className='desktopmenu'>
         <Link activeClass='active' to='intro'spy={true } smooth={true} offset={-100}  duration={500} className="desktopmenulistitem">Home</Link>
         <Link activeClass='active' to='skills'spy={true } smooth={true} offset={-50}  duration={500}className="desktopmenulistitem">About</Link>
         <Link activeClass='active' to='works'spy={true } smooth={true} offset={-50}  duration={500}className="desktopmenulistitem">Portfolio</Link>
         <Link activeClass='active' to='clients'spy={true } smooth={true} offset={-50}  duration={500} className="desktopmenulistitem">Clients</Link>

        </div>
        <button className='desktopbutton' onClick={() =>{
          document.getElementById('contact').scrollIntoView({behavior:'smooth'})
        }}>📞Contact Me</button>

 
         <img src={menu} alt="logo" className='mobmenu'  onClick={()=> setshowmenu(!showmenu)}/>
        <div className='navmenu' style={{display: showmenu ? 'flex' : 'none'}}>
         <Link activeClass='active' to='intro'spy={true } smooth={true} offset={-100}  duration={500} className="listitem" onClick={()=> setshowmenu(false)}>Home</Link>
         <Link activeClass='active' to='skills'spy={true } smooth={true} offset={-50}  duration={500}className="listitem" onClick={()=>  setshowmenu(false)}>About</Link>
         <Link activeClass='active' to='works'spy={true } smooth={true} offset={-50}  duration={500}className="listitem" onClick={()=>   setshowmenu(false)}>Portfolio</Link>
         <Link activeClass='active' to='clients'spy={true } smooth={true} offset={-50}  duration={500} className="listitem" onClick={()=>setshowmenu(false)}>Clients</Link>
         <Link activeClass='active' to='clients'spy={true } smooth={true} offset={-50}  duration={500} className="listitem" onClick={()=>setshowmenu(false)}>Contact</Link>

        </div>
    </nav>
  )
}

export default Navbar;