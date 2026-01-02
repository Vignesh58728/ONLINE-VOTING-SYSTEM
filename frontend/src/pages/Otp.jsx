import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Otp = () => {
   const [otp, setOtp] = useState('');
   const navigate = useNavigate();
   const location = useLocation();
   const [aadhaar, setAadhaar] = useState('');

   useEffect(() => {
      if (location.state && location.state.aadhaar) {
         setAadhaar(location.state.aadhaar);
      } else {
         alert("No Aadhaar found, redirecting to login.");
         navigate('/');
      }
   }, [location, navigate]);

   const handleVerifyOtp = async (e) => {
      e.preventDefault();
      try {
         await axios.post('http://localhost:5000/verify-otp', { aadhaar, otp });

         // Login Success
         localStorage.setItem('token', 'otp-session-' + Date.now());
         localStorage.setItem('user', JSON.stringify({ aadhaar }));

         alert("Login Successful!");
         navigate('/vote'); // Updated to /vote
      } catch (err) {
         console.error(err);
         alert(err.response?.data?.message || "Invalid OTP");
      }
   };

   return (
      <div className="container" style={{ minHeight: '100vh', paddingTop: '100px', display: 'flex', justifyContent: 'center', background: '#ffffff', transition: 'background-color 0.3s ease' }}>
         <div className="glass" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px', backgroundColor: '#f8fafc', borderColor: '#e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
               <span style={{ background: 'linear-gradient(135deg, #1e293b, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 'bold' }}>Verify OTP</span>
            </h2>
            <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#64748b' }}>
               Sent to Aadhaar ending in {aadhaar.slice(-4)}
            </p>

            <form onSubmit={handleVerifyOtp}>
               <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Enter OTP</label>
                  <input
                     type="text"
                     value={otp}
                     onChange={(e) => setOtp(e.target.value)}
                     placeholder="Enter 6-digit OTP"
                     maxLength="6"
                     style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', background: '#ffffff', color: '#1e293b', letterSpacing: '4px', textAlign: 'center' }}
                     required
                  />
               </div>
               <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Verify & Login</button>
            </form>
         </div>
      </div>
   );
};

export default Otp;
