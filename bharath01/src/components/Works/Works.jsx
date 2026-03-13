import React from 'react'
import './Works.css';
import portfolio1 from '../../assets/portfolio-1.png';
import portfolio2 from '../../assets/portfolio-2.png';
import portfolio3 from '../../assets/portfolio-3.png';
import portfolio4 from '../../assets/portfolio-4.png';
import portfolio5 from '../../assets/portfolio-5.png';
import portfolio6 from '../../assets/portfolio-6.png';


const Works = () => {
    return (
        <section id='works'>
            <h2 className="workstitle">My Portfolio</h2>
            <div className='work-con'>            
                <span className="worksdesc">I am a passionate and hardworking person who always tries to give my best in every task.<br /> I have good skills and I am eager to learn new things to improve my work and achieve my goals.</span>
            </div>
            <div className="worksimgs" >
                <div className='portfolio-project'>
                    <img src={portfolio1} alt="" className="worksimg" />
                    <img src={portfolio2} alt="" className="worksimg" />
                    <img src={portfolio3} alt="" className="worksimg" />
                    <img src={portfolio4} alt="" className="worksimg" />
                    <img src={portfolio5} alt="" className="worksimg" />
                    <img src={portfolio6} alt="" className="worksimg" />

                </div>

            </div>
            <button className="workbtn"> Show more</button>
        </section>
    )
}

export default Works