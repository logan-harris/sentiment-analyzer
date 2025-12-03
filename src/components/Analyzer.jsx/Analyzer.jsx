import React, { useState } from 'react';

export default function Analyzer() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // CHANGE THIS TO YOUR VM'S PUBLIC IP
  const API_URL = "http://YOUR_VM_PUBLIC_IP:3000/analyze";

  const analyzeText = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({ error: "Error connecting to server." });
    }

    setLoading(false);
  };

  return (
    <div className="analyzer">
      <textarea
        placeholder="Enter text to analyze..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={analyzeText} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {result && (
        <div className="result-box">
          {result.error ? (
            <p className="error">{result.error}</p>
          ) : (
            <>
              <p><strong>Label:</strong> {result.label}</p>
              <p><strong>Score:</strong> {result.score}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
