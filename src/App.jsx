import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Timeline from './components/Timeline'
import Flashcards from './components/Flashcards'
import Quiz from './components/Quiz'
import PreviousElections from './components/PreviousElections'
import ElectionDetail from './components/ElectionDetail'
import LiveElection from './components/LiveElection'
import './index.css'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <header style={{ marginTop: '80px' }}>
        <h1 style={{ marginBottom: '0', paddingBottom: '0.5rem' }}>Indian Election Interactive Guide</h1>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/terms" element={<Flashcards />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/previous" element={<PreviousElections />} />
          <Route path="/previous/:year" element={<ElectionDetail />} />
          <Route path="/live" element={<LiveElection />} />
        </Routes>
      </main>

      <footer style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-light)', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
        <p>Built for educational purposes to simplify the Indian Election System.</p>
      </footer>
    </div>
  )
}

export default App
