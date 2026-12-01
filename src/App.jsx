import { useState } from 'react'
import './App.css'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import RankingSection from './components/RankingSection/RankingSection.jsx'
import useWebSocket from './useWebSocket.js'

const periods = [
  { id: 'daily', label: 'Gaur', description: 'Gaurko egunean' },
  { id: 'monthly', label: 'Hilabetea', description: 'Hilabete honetan' },
  { id: 'yearly', label: 'Urtea', description: 'Urte honetan' },
  { id: 'allTime', label: 'Betikoak', description: 'Orain arte' },
]

function App() {
  const [selectedPeriod, setSelectedPeriod] = useState('daily')
  const { statsByPeriod, loadingByPeriod } = useWebSocket()
  const activePeriod = periods.find(({ id }) => id === selectedPeriod)

  return (
    <>
      <main className="dashboard">
        <Header />
        <nav className="period-navigation" aria-label="Aukeratu estatistika epea">
          {periods.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="period-button"
              aria-pressed={selectedPeriod === id}
              onClick={() => setSelectedPeriod(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        <RankingSection
          period={selectedPeriod}
          periodDescription={activePeriod.description}
          stats={statsByPeriod[selectedPeriod]}
          isLoading={loadingByPeriod[selectedPeriod]}
        />
      </main>
      <Footer />
    </>
  )
}

export default App
