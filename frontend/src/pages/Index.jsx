import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Index = () => {
   const [aadhaar, setAadhaar] = useState('');
   const navigate = useNavigate();

   const handleSendOtp = async (e) => {
      e.preventDefault();
      try {
         // Verify Aadhaar exists first
         await axios.post('http://localhost:5000/verify-aadhaar', { aadhaar });

         // Send OTP
         const res = await axios.post('http://localhost:5000/send-otp', { aadhaar });
         alert(`OTP Sent! (Check Server Console)\nDev Note: OTP is ${res.data.otp}`);

         // Navigate to OTP page
         navigate('/otp', { state: { aadhaar } });

      } catch (err) {
         console.error(err);
         alert(err.response?.data?.message || "Login Failed");
      }
   };

   return (
      <div className="container" style={{ minHeight: '100vh', paddingTop: '100px', display: 'flex', justifyContent: 'center', background: '#ffffff', transition: 'background-color 0.3s ease' }}>
         <div className="glass" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px', backgroundColor: '#f8fafc', borderColor: '#e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
               <span style={{ background: 'linear-gradient(135deg, #1e293b, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 'bold' }}>Voter Login</span>
            </h2>

            <form onSubmit={handleSendOtp}>
               <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Aadhaar Number</label>
                  <input
                     type="text"
                     value={aadhaar}
                     onChange={(e) => setAadhaar(e.target.value)}
                     placeholder="Enter 12-digit Aadhaar"
                     maxLength="12"
                     style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', background: '#ffffff', color: '#1e293b' }}
                     required
                  />
               </div>
               <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send OTP</button>
            </form>
            <p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#64748b' }}>
               New User? <Link to="/register" style={{ color: '#6366f1', fontWeight: '600' }}>Register Here</Link>
            </p>
         </div>
      </div>
   );
};

export default Index;
