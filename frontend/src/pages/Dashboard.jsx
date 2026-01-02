import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ElectionCard from '../components/ElectionCard';

const Dashboard = () => {
   const [elections, setElections] = useState([]);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      fetchElections();
   }, []);

   const fetchElections = async () => {
      try {
         const res = await axios.get('http://localhost:5000/api/elections');
         setElections(res.data);
         setLoading(false);
      } catch (err) {
         console.error("Failed to fetch elections", err);
         setLoading(false);
      }
   };

   const handleVote = async (candidateName) => {
      try {
         const userStr = localStorage.getItem('user');
         if (!userStr) {
            alert("Please login first!");
            window.location.href = '/login';
            return;
         }
         const user = JSON.parse(userStr);
         const aadhaar = user.aadhaar;

         const res = await axios.post('http://localhost:5000/cast-vote', {
            aadhaar,
            candidate: candidateName
         });

         alert(res.data.message); // "Vote cast successfully"
      } catch (err) {
         console.error(err);
         alert(err.response?.data?.message || "Voting Failed");
      }
   };

   return (
      <div className="container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '2rem', background: '#ffffff', maxWidth: '100%' }}>
         <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <span className="hero-gradient-text">Active Elections (Live)</span>
         </h1>

         {loading ? (
            <p style={{ textAlign: 'center' }}>Loading Elections...</p>
         ) : (
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
               {elections.map((election) => (
                  <ElectionCard
                     key={election.id}
                     election={election}
                     onVote={handleVote}
                  />
               ))}
            </div>
         )}
      </div>
   );
};

export default Dashboard;
