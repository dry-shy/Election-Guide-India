import React, { useState, useEffect } from 'react';
import { Activity, Radio, ChevronRight } from 'lucide-react';

const LiveElection = () => {
  const [turnout, setTurnout] = useState(12);
  const [newsIndex, setNewsIndex] = useState(0);

  const breakingNews = [
    "Phase 1 polling begins across 102 constituencies.",
    "ECI reports peaceful voting in major states.",
    "Voter turnout crosses 45% by 1 PM.",
    "Special arrangements made for senior citizens at booths.",
    "VVPAT verification proceeding smoothly."
  ];

  useEffect(() => {
    // Simulate live turnout increase
    const turnoutTimer = setInterval(() => {
      setTurnout(prev => (prev < 68 ? prev + Math.floor(Math.random() * 3) : prev));
    }, 5000);

    // Rotate breaking news
    const newsTimer = setInterval(() => {
      setNewsIndex(prev => (prev + 1) % breakingNews.length);
    }, 4000);

    return () => {
      clearInterval(turnoutTimer);
      clearInterval(newsTimer);
    };
  }, []);

  return (
    <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '2rem' }}>
        <Radio color="#dc3545" className="pulse-animation" />
        <h2 style={{ margin: 0, color: '#dc3545' }}>Live Election Dashboard (Simulation)</h2>
      </div>

      {/* Breaking News Ticker */}
      <div style={{ 
        background: 'var(--navy)', 
        color: 'white', 
        padding: '10px 20px', 
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '2rem'
      }}>
        <div style={{ background: '#dc3545', padding: '5px 10px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
          BREAKING
        </div>
        <div style={{ flexGrow: 1, overflow: 'hidden' }}>
          <p style={{ margin: 0, animation: 'fadeIn 0.5s' }} key={newsIndex}>
            {breakingNews[newsIndex]}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Turnout Widget */}
        <div style={{ background: 'var(--white)', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity size={20} color="var(--saffron)" />
            Estimated Voter Turnout
          </h3>
          
          <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'var(--green)', textAlign: 'center', margin: '20px 0' }}>
            {turnout}%
          </div>
          
          <div style={{ width: '100%', background: '#e2e8f0', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
            <div style={{ 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--saffron), var(--green))', 
              width: `${turnout}%`,
              transition: 'width 1s ease-in-out'
            }}></div>
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '10px' }}>
            *Data simulated for educational purposes
          </p>
        </div>

        {/* Phase Info Widget */}
        <div style={{ background: 'var(--white)', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '15px' }}>Current Phase Details</h3>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              <span style={{ color: 'var(--text-light)' }}>Phase</span>
              <span style={{ fontWeight: 'bold' }}>Phase 1 of 7</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              <span style={{ color: 'var(--text-light)' }}>States/UTs</span>
              <span style={{ fontWeight: 'bold' }}>21</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              <span style={{ color: 'var(--text-light)' }}>Constituencies</span>
              <span style={{ fontWeight: 'bold' }}>102</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-light)' }}>Polling Stations</span>
              <span style={{ fontWeight: 'bold' }}>1.87 Lakhs</span>
            </li>
          </ul>
        </div>
        
      </div>
    </div>
  );
};

export default LiveElection;
