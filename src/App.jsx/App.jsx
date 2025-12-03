import React from 'react'
import Analyzer from './components/Analyzer'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Sentiment Analyzer</h1>
        <p className="subtitle">Analyze text using your cloud-hosted API</p>
      </header>

      <main className="container">
        <Analyzer />
      </main>

      <footer className="footer">
        <small>Powered by your Oracle Cloud VM • Port 3000</small>
      </footer>
    </div>
  )
}
