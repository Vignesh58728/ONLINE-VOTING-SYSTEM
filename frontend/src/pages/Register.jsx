import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // Assuming axios is imported or globally available

const Register = () => {
   // State for form fields
   const [formData, setFormData] = useState({
      name: '',
      aadhaar: '',
      phone: ''
   });

   const { name, aadhaar, phone } = formData;

   const onChange = (e) => {
      setFormData((prevState) => ({
         ...prevState,
         [e.target.name]: e.target.value
      }));
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      try {
         const res = await axios.post('http://localhost:5000/register-voter', { name, aadhaar, phone });
         alert(res.data.message);
         window.location.href = '/login';
      } catch (err) {
         console.error(err);
         alert(err.response?.data?.message || "Registration Failed");
      }
   };

   return (
      <div className="container" style={{ minHeight: '100vh', paddingTop: '100px', display: 'flex', justifyContent: 'center', background: '#ffffff', transition: 'background-color 0.3s ease' }}>
         <div className="glass" style={{ padding: '2.5rem', width: '100%', maxWidth: '500px', backgroundColor: '#f8fafc', borderColor: '#e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
               <span style={{ background: 'linear-gradient(135deg, #1e293b, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 'bold' }}>Voter Registration</span>
            </h2>

            <form onSubmit={handleSubmit}>
               <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Full Name</label>
                  <input
                     type="text"
                     name="name"
                     value={name}
                     onChange={onChange}
                     placeholder="Enter your full name"
                     style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', background: '#ffffff', color: '#1e293b' }}
                     required
                  />
               </div>

               <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Aadhaar Number (12 Digits)</label>
                  <input
                     type="text"
                     name="aadhaar"
                     value={aadhaar}
                     onChange={onChange}
                     placeholder="Enter 12-digit Aadhaar"
                     maxLength="12"
                     style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', background: '#ffffff', color: '#1e293b' }}
                     required
                  />
               </div>

               <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Phone Number</label>
                  <input
                     type="tel"
                     name="phone"
                     value={phone}
                     onChange={onChange}
                     placeholder="Enter phone number"
                     style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', background: '#ffffff', color: '#1e293b' }}
                     required
                  />
               </div>

               <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register Voter</button>
            </form>
            <p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#64748b' }}>
               Already registered? <Link to="/login" style={{ color: '#6366f1', fontWeight: '600' }}>Verify Aadhaar</Link>
            </p>
         </div>
      </div>
   );
};

export default Register;
