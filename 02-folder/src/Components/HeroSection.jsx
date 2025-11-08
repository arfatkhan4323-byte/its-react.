import React from "react";
import "../App.css";


const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1>Your Global Bridge to Smarter Warehousing and 3PL Solutions.</h1>
        <p>
          3PL Dynamics is a tech-driven logistics company specializing in
          third-party logistics (3PL) solutions, offering warehousing, order
          fulfillment, distribution, and custom logistics software to optimize
          global supply chains.
        </p>
        
        <div className="buttons">
          <button className="get-started">Get Started</button>
          <button className="learn-more">Learn More</button>
        </div>
        <h1 class="flex justify-center items-center bg-black">Our Features</h1>
        <p class="flex justify-center items-center bg-black">Let us show you how we can help your business thrive.</p>
      </div>

      </section>

      
  );

};


export default HeroSection;