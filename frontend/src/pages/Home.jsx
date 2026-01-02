import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
   return (
      <div className="home">
         <section className="hero">
            <div className="container hero-content">
               <h1>
                  The Future of <br />
                  <span className="hero-gradient-text">Secure Voting</span>
               </h1>
               <p>
                  Experience a new era of democracy. Fast, transparent, and blockchain-inspired security for your organization's elections.
               </p>
               <div className="hero-buttons">
                  <Link to="/register" className="btn btn-primary">
                     Get Started
                  </Link>
                  <Link to="/features" className="btn btn-outline">
                     Learn More
                  </Link>
               </div>
            </div>
         </section>

         {/* More sections can be added here */}
      </div>
   );
};

export default Home;
