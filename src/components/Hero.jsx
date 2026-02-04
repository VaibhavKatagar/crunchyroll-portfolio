import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Vaibhav Katagar</h1>
          <h2>Java Full Stack Developer</h2>
          <p>
            I build clean, responsive, and scalable web applications
            with strong fundamentals and modern UI.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="primary">View Projects</a>
            <a href="#contact" className="secondary">Contact Me</a>
            <a href="/Resume vaibhav katagar 22.pdf" download className="secondary">Download Resume</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/IMG_20240127_174443.jpg.jpeg" alt="Vaibhav Katagar" />
        </div>
      </div>
    </section>
  );
}
