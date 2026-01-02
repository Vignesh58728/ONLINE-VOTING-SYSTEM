import React from 'react';

const ElectionCard = ({ election, onVote }) => {
   return (
      <div className="glass" style={{ padding: '1.5rem', marginBottom: '1.5rem', transition: 'var(--transition)' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{election.title}</h3>
            <span style={{
               background: 'rgba(99, 102, 241, 0.2)',
               color: 'var(--primary-color)',
               padding: '0.25rem 0.75rem',
               borderRadius: '20px',
               fontSize: '0.8rem',
               fontWeight: '600'
            }}>
               Active
            </span>
         </div>

         <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {election.description}
         </p>

         <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Candidates:</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
               {election.candidates.map((candidate) => (
                  <div key={candidate.id} style={{
                     border: '1px solid var(--glass-border)',
                     padding: '1rem',
                     borderRadius: '0.5rem',
                     background: 'rgba(255, 255, 255, 0.03)',
                     display: 'flex',
                     justifyContent: 'space-between',
                     alignItems: 'center'
                  }}>
                     <div>
                        <p style={{ fontWeight: '600' }}>{candidate.name}</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{candidate.party}</p>
                     </div>
                     <button
                        onClick={() => onVote(candidate.name)}
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                     >
                        Vote
                     </button>
                  </div>
               ))}
            </div>
         </div>
      </div>
   );
};

export default ElectionCard;
