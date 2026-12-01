import './App.css'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import RankingSection from './components/RankingSection/RankingSection.jsx'
import useWebSocket from './useWebSocket.js'

function App() {
  const { stats, isLoading } = useWebSocket()

  return (
    <>
      <main className="dashboard">
        <Header editCount={stats.editCount} />
        <RankingSection stats={stats} isLoading={isLoading} />
      </main>
      <Footer />
    </>
  )
}

export default App
