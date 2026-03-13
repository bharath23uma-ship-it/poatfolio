import React from 'react'
import'./skill.css';
import UIdesign from '../../assets/ui-design.png';
import WebDesign from '../../assets/website-design.png';
import Appdesign from '../../assets/app-design.png';

const Skill =() =>  {
    return (
        <section id='skills'>
            <span className='skilltitle'> What i Do</span><br/>
            <span className='skilldesc'>I am skilled and passionate front-end devoloper and web-designer with experience of a year through multiple projects, as well as working in back-end projects.</span>
            
            <div className="skillbars">
                <div className="skillbar">
                    <img src={UIdesign} alt="" className="skillbarimg" />
                    <div className="skillbartext">
                        <h2>UI/UX Design</h2>
                        <p>This is a demo text,you can write your own content here .</p>
                    </div>
                </div>

                <div className="skillbar">
                    <img src={WebDesign} alt="" className="skillbarimg" />
                    <div className="skillbartext">
                        <h2>Website design</h2>
                        <p>This demo text can be changed while making the production ready website.</p>
                    </div>
                </div>

                <div className="skillbar">
                    <img src={Appdesign} alt="" className="skillbarimg" />
                    <div className="skillbartext">
                        <h2>App design</h2>
                        <p>You can write text related to mobile app development</p>
                    </div>
                </div>
            </div>

        </section>
    );
}

export default Skill