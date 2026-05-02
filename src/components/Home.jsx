import React from 'react';
import Assistant from './Assistant';

const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      <section className="glass-panel" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem', background: 'linear-gradient(90deg, var(--saffron), var(--navy))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Welcome to the World's Largest Democracy
        </h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Explore the fascinating journey of how India elects its leaders. Use the tools above to navigate through the timeline, master key terms with our flashcards, or test your knowledge with the quiz.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <div style={{ background: 'var(--white)', padding: '20px', borderRadius: '12px', minWidth: '200px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--saffron)', margin: '0 0 10px 0' }}>968M+</h3>
            <p style={{ color: 'var(--text-light)', margin: 0 }}>Eligible Voters</p>
          </div>
          <div style={{ background: 'var(--white)', padding: '20px', borderRadius: '12px', minWidth: '200px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--green)', margin: '0 0 10px 0' }}>1M+</h3>
            <p style={{ color: 'var(--text-light)', margin: 0 }}>Polling Stations</p>
          </div>
          <div style={{ background: 'var(--white)', padding: '20px', borderRadius: '12px', minWidth: '200px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--navy)', margin: '0 0 10px 0' }}>543</h3>
            <p style={{ color: 'var(--text-light)', margin: 0 }}>Lok Sabha Seats</p>
          </div>
        </div>
      </section>

      <section>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Ask Your Election Sahayak</h2>
        <Assistant />
      </section>
    </div>
  );
};

export default Home;
