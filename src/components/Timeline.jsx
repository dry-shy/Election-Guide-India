import React from 'react';
import { CalendarDays, Megaphone, PenTool, CheckCircle, Vote, BarChart } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    title: "Announcement & MCC",
    description: "The Election Commission announces the dates. The Model Code of Conduct (MCC) comes into effect immediately to ensure a level playing field.",
    icon: <Megaphone size={24} color="var(--navy)" />,
    align: "left"
  },
  {
    id: 2,
    title: "Filing Nominations",
    description: "Candidates submit their nomination papers along with affidavits detailing their assets, liabilities, and criminal records (if any).",
    icon: <PenTool size={24} color="var(--navy)" />,
    align: "right"
  },
  {
    id: 3,
    title: "Scrutiny & Withdrawal",
    description: "The Returning Officer scrutinizes the nominations. Invalid ones are rejected. Candidates can also withdraw their names by a certain date.",
    icon: <CheckCircle size={24} color="var(--navy)" />,
    align: "left"
  },
  {
    id: 4,
    title: "Campaigning",
    description: "Candidates and parties campaign. This officially ends 48 hours before the polling day, a period known as 'Silence Period'.",
    icon: <CalendarDays size={24} color="var(--navy)" />,
    align: "right"
  },
  {
    id: 5,
    title: "Polling Day",
    description: "Citizens cast their votes using Electronic Voting Machines (EVMs) and VVPATs across designated polling booths.",
    icon: <Vote size={24} color="var(--navy)" />,
    align: "left"
  },
  {
    id: 6,
    title: "Counting & Results",
    description: "Votes are counted under strict supervision. The candidate with the highest number of votes in a constituency is declared the winner.",
    icon: <BarChart size={24} color="var(--navy)" />,
    align: "right"
  }
];

const Timeline = () => {
  return (
    <div className="glass-panel">
      <h2>Election Process Timeline</h2>
      <p style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>
        Understand the step-by-step journey of how an election is conducted in India.
      </p>
      
      <div className="timeline-container">
        {timelineData.map((item) => (
          <div key={item.id} className={`timeline-item timeline-${item.align}`}>
            <div className="timeline-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                {item.icon}
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
