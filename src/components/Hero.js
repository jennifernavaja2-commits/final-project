import "./Hero.css";
import profilePic from "./picture.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-image">
        <img src={profilePic} alt="Jennifer Navaja" className="profile-pic" />
      </div>
      <div className="hero-text">
        <h1>Hello, I'm <span>Jennifer Navaja</span></h1>
        <p>As a pasionate Computer Science student, I want to specialize in mobile application development . I dont fully understand everything  yet, but I am willing to learn step by step with proper guidance.</p>
        <a href="#projects" className="btn">View My Projects</a>
      </div>
    </section>
  );
}

export default Hero;
