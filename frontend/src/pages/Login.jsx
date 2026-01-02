import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // Added axios import

const Login = () => {
   const [aadhaar, setAadhaar] = useState('');

   const onChange = (e) => {
      setAadhaar(e.target.value);
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      try {
         const res = await axios.post('http://localhost:5000/verify-aadhaar', { aadhaar });
         localStorage.setItem('token', res.data.token);
         localStorage.setItem('user', JSON.stringify(res.data.user));
         alert("Aadhaar Verified! Welcome.");
         window.location.href = '/dashboard';
      } catch (err) {
         console.error(err);
         alert(err.response?.data?.message || "Verification Failed");
      }
   };

   return (
      <div className="container" style={{ paddingTop: '100px', display: 'flex', justifyContent: 'center' }}>
         <div className="glass" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
               <span className="hero-gradient-text">Voter Login</span>
            </h2>

            <form onSubmit={handleSubmit}>
               <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Aadhaar Number</label>
                  <input
                     type="text"
                     name="aadhaar"
                     value={aadhaar}
                     onChange={onChange}
                     placeholder="Enter 12-digit Aadhaar"
                     maxLength="12"
                     style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                     required
                  />
               </div>

               <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Verify & Login</button>
            </form>
            <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
               New User? <Link to="/register" style={{ color: 'var(--primary-color)' }}>Register Here</Link>
            </p>
         </div>
      </div>
   );
};

export default Login;
