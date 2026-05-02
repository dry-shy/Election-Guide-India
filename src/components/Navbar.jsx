import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HelpCircle, Clock, BookOpen, CheckSquare, History, Activity } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const getLinkClass = (path) => {
    return location.pathname === path ? "nav-btn active-nav-btn" : "nav-btn";
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand">
        <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--navy)' }}>
          Election Guide India
        </span>
      </div>
      <div className="navbar-links">
        <Link to="/" className={getLinkClass('/')}>
          <HelpCircle size={18} />
          <span>Assistant</span>
        </Link>
        <Link to="/timeline" className={getLinkClass('/timeline')}>
          <Clock size={18} />
          <span>Timeline</span>
        </Link>
        <Link to="/terms" className={getLinkClass('/terms')}>
          <BookOpen size={18} />
          <span>Terms</span>
        </Link>
        <Link to="/quiz" className={getLinkClass('/quiz')}>
          <CheckSquare size={18} />
          <span>Quiz</span>
        </Link>
        <Link to="/previous" className={getLinkClass('/previous')}>
          <History size={18} />
          <span>Previous</span>
        </Link>
        <Link to="/live" className={getLinkClass('/live')}>
          <Activity size={18} />
          <span>Live Updates</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
