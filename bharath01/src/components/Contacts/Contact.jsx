import React from 'react'
import './contact.css';
import walmart from '../../assets/walmart.png';
import adobe from '../../assets/adobe.png';
import microsoft from '../../assets/microsoft.png';
import facebook from '../../assets/facebook.png';
import facebookicon from '../../assets/facebook-icon.png';
import twittericon from '../../assets/twitter.png';
import youtubeicon from '../../assets/youtube.png';
import instagramicon from '../../assets/instagram.png';

const Contact = () => {
  return (
   <section id='contactpage'>
    <div id="clients">
        <h1 className="contactpagetitle">My Clients</h1>
        <p className="clientdesc">I Have Had a opportunity to work with a diverse group of companies.
            some of the notable companies I have worked with includes.
        </p>
        <div className="clientimgs">

         <img src={walmart } alt="client" className="clientimg" />
         <img src={adobe} alt="client" className="clientimg" />
         <img src={microsoft} alt="client" className="clientimg" />
         <img src={facebook} alt="client" className="clientimg" />

        </div>
        
            </div>

    <div id="contacts">
        <h1 className="contactpagetitle">Contact Me</h1>
        <span className="contactdesc">Please fill out the from below to discuss any work opportunities.</span>
        <form  className="contactform">
            <input type="text" className="name"  placeholder='Your Name'/> 
            <input type="e-mail" className="email" placeholder='Your E-Mail' />
            <textarea className="msg" name="message" rows="5" placeholder='Your Message'></textarea>
            <button  type ='submit' value="send" className="submitted">Submit</button>

            <div className="links">
                <img src={facebookicon} alt="facebook" className="link" />
                <img src={ twittericon } alt="twitter" className="link" />
                <img src={youtubeicon} alt="youtube" className="link" />
                <img src={instagramicon} alt="instagram" className="link" />
            </div>


            </form>
    </div>
   </section>
  );
}

export default Contact