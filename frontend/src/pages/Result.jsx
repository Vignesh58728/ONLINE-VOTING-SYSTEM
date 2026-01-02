import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Result = () => {
   const [results, setResults] = useState({});
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      fetchResults();
      const interval = setInterval(fetchResults, 5000); // Poll every 5 seconds
      return () => clearInterval(interval);
   }, []);

   const fetchResults = async () => {
      try {
         const res = await axios.get('http://localhost:5000/results');
         setResults(res.data);
         setLoading(false);
      } catch (err) {
         console.error("Failed to fetch results", err);
         setLoading(false);
      }
   };

   return (
      <div className="container" style={{ minHeight: '100vh', paddingTop: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#ffffff', maxWidth: '100%' }}>
         <h1 className="hero-gradient-text" style={{ marginBottom: '2rem' }}>Live Election Results</h1>

         {loading ? (
            <p>Loading Results...</p>
         ) : (
            <div className="glass" style={{ padding: '2rem', width: '100%', maxWidth: '600px', backgroundColor: '#f8fafc', borderColor: '#e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
               {Object.keys(results).length === 0 ? (
                  <p style={{ textAlign: 'center' }}>No votes cast yet.</p>
               ) : (
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                     {Object.entries(results).map(([candidate, count]) => (
                        <li key={candidate} style={{
                           display: 'flex',
                           justifyContent: 'space-between',
                           padding: '1rem',
                           borderBottom: '1px solid var(--glass-border)',
                           fontSize: '1.2rem'
                        }}>
                           <strong style={{ color: 'var(--text-primary)' }}>{candidate}</strong>
                           <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{count} Votes</span>
                        </li>
                     ))}
                  </ul>
               )}
            </div>
         )}

         <div style={{ marginTop: '2rem' }}>
            <Link to="/vote" className="btn btn-primary">Back to Voting</Link>
         </div>
      </div>
   );
};

export default Result;
