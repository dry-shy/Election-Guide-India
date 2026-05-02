import React from 'react';
import { Link } from 'react-router-dom';
import { Users, TrendingUp, Calendar, MapPin, ChevronRight } from 'lucide-react';

const previousElectionData = [
  {
    year: 2024,
    type: "18th Lok Sabha",
    turnout: "65.79%",
    totalSeats: 543,
    highlight: "Held in seven phases. The NDA formed the government for a third consecutive term."
  },
  {
    year: 2019,
    type: "17th Lok Sabha",
    turnout: "67.40%",
    totalSeats: 543,
    highlight: "Highest ever voter turnout recorded in history. VVPATs were used in all polling stations for the first time."
  },
  {
    year: 2014,
    type: "16th Lok Sabha",
    turnout: "66.44%",
    totalSeats: 543,
    highlight: "Introduction of NOTA (None of the Above) option nationwide."
  }
];

const PreviousElections = () => {
  return (
    <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Historical Election Data</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: '3rem' }}>
        A look back at recent General Elections in India. Click on an election to view detailed statistics.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {previousElectionData.map((election, index) => (
          <Link to={`/previous/${election.year}`} key={index} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ 
              background: 'var(--white)', 
              padding: '25px', 
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
              borderLeft: '5px solid var(--saffron)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--navy)' }}>{election.year} General Elections</h3>
                  <ChevronRight size={20} color="var(--saffron)" />
                </div>
                <span style={{ background: '#e2e8f0', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                  {election.type}
                </span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Users size={20} color="var(--green)" />
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Voter Turnout</div>
                    <div style={{ fontWeight: 'bold' }}>{election.turnout}</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={20} color="var(--green)" />
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Total Seats</div>
                    <div style={{ fontWeight: 'bold' }}>{election.totalSeats}</div>
                  </div>
                </div>
              </div>
              
              <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', display: 'flex', gap: '10px' }}>
                <TrendingUp size={20} color="var(--saffron)" style={{ flexShrink: 0 }} />
                <p style={{ margin: 0, fontSize: '0.95rem' }}>{election.highlight}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PreviousElections;
