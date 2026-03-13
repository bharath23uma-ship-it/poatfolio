import './intro.css'
import bg from '../../assets/bg.png';
import btnImg from '../../assets/hireme.png';
import { Link } from 'react-scroll';

const Intro = () => {
  return (
  <section id="intro">
    <div className="introcontent"> 
        <span className="hello">Hello,</span>
        <span className="introcontent">i'm <span className="introname">Bharath Jayakumar</span>Website designer</span>
         <p className="intropara">i am a skilled web designer with a experience in creating <br />visually appealing and user friendly websites.</p>
         <Link> <button className="btn"><img src={btnImg} alt="hireme"  className='btnImg'/>Hire Me👍</button></Link>
         
    </div>
    <img src={bg} alt="profile" className="bg" />
  </section>
  
  )
}

export default Intro