import React, { useState } from 'react';
import './App.css';

interface AnalysisResponse {
  analysis_report: string;
}

const App: React.FC = () => {
  const [stockSymbol, setStockSymbol] = useState('');
  const [newsArticle, setNewsArticle] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError('');
    setAnalysisResult('');

    try {
      const response = await fetch('http://127.0.0.1:8000/analyze_news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          stock_symbol: stockSymbol,
          news_article: newsArticle,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data: AnalysisResponse = await response.json();
      setAnalysisResult(data.analysis_report);

    } catch (err: any) {
      setError(`Failed to fetch analysis: ${err.message}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Options Trading News Analyzer</h1>
      </header>
      <div className="input-section">
        <label htmlFor="symbol-input">Stock Symbol</label>
        <input
          id="symbol-input"
          type="text"
          value={stockSymbol}
          onChange={(e) => setStockSymbol(e.target.value)}
          placeholder="e.g., GOOG"
          className="symbol-input"
        />
        <label htmlFor="news-input">News Article</label>
        <textarea
          id="news-input"
          value={newsArticle}
          onChange={(e) => setNewsArticle(e.target.value)}
          placeholder="Enter the news article here..."
          className="news-textarea"
        />
        <button onClick={handleAnalyze} disabled={isLoading} className="analyze-button">
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {error && <div className="error-message">Error: {error}</div>}

      <div className="result-section">
        <h2>Analysis Report</h2>
        <pre className="analysis-output">
          {analysisResult || 'Your analysis will appear here.'}
        </pre>
      </div>
    </div>
  );
};

export default App;