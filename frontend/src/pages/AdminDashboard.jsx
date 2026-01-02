import React, { useState } from 'react';

const AdminDashboard = () => {
   const [elections, setElections] = useState([
      { id: 1, title: 'Student Council President', status: 'Active' },
      { id: 2, title: 'Department Representative', status: 'Upcoming' }
   ]);

   const [formData, setFormData] = useState({
      title: '',
      description: '',
   });

   const { title, description } = formData;

   const onChange = (e) => {
      setFormData((prevState) => ({
         ...prevState,
         [e.target.name]: e.target.value
      }));
   };

   const onSubmit = (e) => {
      e.preventDefault();
      const newElection = {
         id: elections.length + 1,
         title,
         status: 'Upcoming'
      };
      setElections([...elections, newElection]);
      setFormData({ title: '', description: '' });
      // TODO: Connect to backend
   };

   const handleDelete = (id) => {
      setElections(elections.filter(election => election.id !== id));
      // TODO: Connect to backend
   };

   return (
      <div className="container" style={{ paddingTop: '100px', paddingBottom: '2rem' }}>
         <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="hero-gradient-text">Admin Dashboard</span>
         </h1>

         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Create Election Form */}
            <div className="glass" style={{ padding: '2rem' }}>
               <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Create New Election</h2>
               <form onSubmit={onSubmit}>
                  <div style={{ marginBottom: '1.5rem' }}>
                     <label htmlFor="title" style={{ display: 'block', marginBottom: '0.5rem' }}>Election Title</label>
                     <input
                        type="text"
                        id="title"
                        name="title"
                        value={title}
                        onChange={onChange}
                        placeholder="Ex: Annual General Election"
                        style={{
                           width: '100%',
                           padding: '0.8rem',
                           borderRadius: '0.5rem',
                           border: '1px solid var(--glass-border)',
                           background: 'rgba(255, 255, 255, 0.05)',
                           color: 'white',
                           outline: 'none'
                        }}
                        required
                     />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                     <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                     <textarea
                        id="description"
                        name="description"
                        value={description}
                        onChange={onChange}
                        placeholder="Enter election details..."
                        rows="4"
                        style={{
                           width: '100%',
                           padding: '0.8rem',
                           borderRadius: '0.5rem',
                           border: '1px solid var(--glass-border)',
                           background: 'rgba(255, 255, 255, 0.05)',
                           color: 'white',
                           outline: 'none',
                           resize: 'none'
                        }}
                        required
                     ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                     Create Election
                  </button>
               </form>
            </div>

            {/* Manage Elections List */}
            <div className="glass" style={{ padding: '2rem' }}>
               <h2 style={{ marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>Manage Elections</h2>
               {elections.length === 0 ? (
                  <p>No elections found.</p>
               ) : (
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                     {elections.map((election) => (
                        <li key={election.id} style={{
                           background: 'rgba(255, 255, 255, 0.05)',
                           padding: '1rem',
                           borderRadius: '0.5rem',
                           display: 'flex',
                           justifyContent: 'space-between',
                           alignItems: 'center'
                        }}>
                           <div>
                              <h4 style={{ marginBottom: '0.25rem' }}>{election.title}</h4>
                              <span style={{
                                 fontSize: '0.8rem',
                                 padding: '0.2rem 0.5rem',
                                 borderRadius: '10px',
                                 background: election.status === 'Active' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                                 color: election.status === 'Active' ? 'var(--primary-color)' : 'var(--text-secondary)'
                              }}>
                                 {election.status}
                              </span>
                           </div>
                           <button
                              onClick={() => handleDelete(election.id)}
                              style={{
                                 background: 'transparent',
                                 border: '1px solid #ef4444',
                                 color: '#ef4444',
                                 padding: '0.5rem 1rem',
                                 borderRadius: '0.5rem',
                                 cursor: 'pointer'
                              }}
                           >
                              Delete
                           </button>
                        </li>
                     ))}
                  </ul>
               )}
            </div>
         </div>
      </div>
   );
};

export default AdminDashboard;
