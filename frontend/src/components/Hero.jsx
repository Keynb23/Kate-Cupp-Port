import './Hero.css';

const Hero = () => {
    return (

        <div className="hero-container">
            <div className="hero-content">
                <h1 className="hero-title">Kate Cupp</h1>
                <h3 className="hero-subtitle">Creative. Strategist. Storyteller.</h3>
                <p className="hero-description">
                    I craft authentic brand stories that are both impactful and effortless. 
                    With a focus on visual marketing and content creation, 
                    I help businesses connect with their audience and leave a lasting impression. 
                    Let's create something meaningful together.
                </p>
                <a href="#contact" className="hero-button">Get in Touch</a>
            </div>
        </div>
    );
};

export default Hero;