import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => {
         if (window.scrollY > 50) {
            setScrolled(true);
         } else {
            setScrolled(false);
         }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
   }, []);

   return (
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
         <div className="container nav-container">
            <Link to="/" className="logo">
               VOTE<span style={{ color: 'var(--primary-color)' }}>X</span>
            </Link>
            <ul className="nav-links">
               <li>
                  <Link to="/" className="nav-link">Home</Link>
               </li>
               <li>
                  <Link to="/dashboard" className="nav-link">Dashboard</Link>
               </li>
               <li>
                  <Link to="/admin" className="nav-link" style={{ color: 'var(--secondary-color)' }}>Admin</Link>
               </li>
               <li>
                  <Link to="/features" className="nav-link">Features</Link>
               </li>
               <li>
                  <Link to="/login" className="nav-link">Login</Link>
               </li>
               <li>
                  <Link to="/register" className="btn btn-primary">Sign Up</Link>
               </li>
            </ul>
         </div>
      </nav>
   );
};

export default Navbar;
