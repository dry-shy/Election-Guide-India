import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Award, CalendarDays, TrendingUp } from 'lucide-react';

const electionDatabase = {
  "2024": {
    type: "18th Lok Sabha",
    winner: "National Democratic Alliance (NDA)",
    seatsWon: 293,
    runnerUp: "Indian National Developmental Inclusive Alliance (INDIA)",
    runnerUpSeats: 234,
    highlights: [
      "Held in 7 phases from 19 April to 1 June 2024.",
      "Largest democratic election in history with over 968 million eligible voters.",
      "642 million voters participated, including 312 million women."
    ],
    details: "The 2024 general elections resulted in the ruling National Democratic Alliance (NDA) securing a third consecutive term, though with a reduced majority. The opposition INDIA bloc performed significantly better than pre-poll predictions."
  },
  "2019": {
    type: "17th Lok Sabha",
    winner: "National Democratic Alliance (NDA)",
    seatsWon: 353,
    runnerUp: "United Progressive Alliance (UPA)",
    runnerUpSeats: 91,
    highlights: [
      "Highest ever voter turnout recorded at 67.4%.",
      "VVPATs were used in all polling stations for the very first time.",
      "The BJP alone secured 303 seats, winning a clear majority."
    ],
    details: "The 2019 elections were marked by a massive mandate for the incumbent NDA government. Key campaign themes included national security and welfare schemes. It was held in 7 phases."
  },
  "2014": {
    type: "16th Lok Sabha",
    winner: "National Democratic Alliance (NDA)",
    seatsWon: 336,
    runnerUp: "United Progressive Alliance (UPA)",
    runnerUpSeats: 60,
    highlights: [
      "First time since 1984 that a single party (BJP) won a simple majority on its own (282 seats).",
      "Introduction of NOTA (None of the Above) option nationwide.",
      "Voter turnout was 66.44%, highest at the time."
    ],
    details: "The 2014 election brought a major political shift in India. The campaign was heavily focused on anti-corruption and development. It was held in 9 phases, making it the longest election in the country's history at that point."
  }
};

const ElectionDetail = () => {
  const { year } = useParams();
  const data = electionDatabase[year];

  if (!data) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Election Data Not Found</h2>
        <p>Sorry, we don't have detailed statistics for the year {year}.</p>
        <Link to="/previous" className="next-btn" style={{ display: 'inline-block', width: 'auto', padding: '10px 20px', textDecoration: 'none' }}>
          Back to Previous Elections
        </Link>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <Link to="/previous" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-light)', textDecoration: 'none', marginBottom: '2rem', width: 'fit-content' }}>
        <ArrowLeft size={16} /> Back
      </Link>

      <div style={{ borderBottom: '2px solid var(--saffron)', paddingBottom: '20px', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--navy)' }}>{year} General Elections</h2>
        <span style={{ fontSize: '1.2rem', color: 'var(--text-light)', fontWeight: 'bold' }}>{data.type}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div style={{ background: '#e6ffed', padding: '20px', borderRadius: '12px', borderLeft: '4px solid var(--green)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Award size={24} color="var(--green)" />
            <h3 style={{ margin: 0, color: 'var(--green)' }}>Winning Alliance</h3>
          </div>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 10px 0' }}>{data.winner}</p>
          <p style={{ margin: 0, color: 'var(--text-light)' }}>Total Seats: <strong>{data.seatsWon}</strong></p>
        </div>

        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '12px', borderLeft: '4px solid var(--navy)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <TrendingUp size={24} color="var(--navy)" />
            <h3 style={{ margin: 0, color: 'var(--navy)' }}>Runner Up</h3>
          </div>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 10px 0' }}>{data.runnerUp}</p>
          <p style={{ margin: 0, color: 'var(--text-light)' }}>Total Seats: <strong>{data.runnerUpSeats}</strong></p>
        </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ color: 'var(--navy)', marginBottom: '1rem' }}>Election Overview</h3>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>{data.details}</p>
      </div>

      <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--navy)', marginBottom: '1.5rem' }}>
          <CalendarDays size={24} color="var(--saffron)" />
          Key Highlights
        </h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '2' }}>
          {data.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ElectionDetail;
