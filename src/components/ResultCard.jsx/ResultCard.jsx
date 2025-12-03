import React from 'react'

function scoreToEmoji(score, label) {
  // score 0-1. Make visualization creative:
  // Positive: sunglasses emojis increasing
  // Negative: chili pepper increasing (as "heat")
  const intensity = Math.round(score * 5) // 0..5
  if (label.toUpperCase().includes('POS')) {
    return '😎'.repeat(Math.max(1, intensity))
  } else {
    return '🌶️'.repeat(Math.max(1, intensity))
  }
}

export default function ResultCard({ label, score }) {
  const normalized = (score ?? 0).toFixed(3)
  const emoji = scoreToEmoji(score, label)
  const polarity = label ?? (score > 0.5 ? 'POSITIVE' : 'NEGATIVE')

  return (
    <div className="result-card" role="status" aria-live="polite">
      <div className="result-header">
        <strong>{polarity}</strong>
        <span className="score">Score: {normalized}</span>
      </div>

      <div className="visual">
        <div className="emoji">{emoji}</div>
        <div className="bar">
          <div
            className={`bar-fill ${polarity.toLowerCase()}`}
            style={{ width: `${Math.round(score * 100)}%` }}
            aria-hidden
          />
        </div>
      </div>
    </div>
  )
}
