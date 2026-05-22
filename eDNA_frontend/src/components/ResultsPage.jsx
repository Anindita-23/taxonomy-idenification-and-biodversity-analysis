import React from 'react';
import SpeciesClassification from './SpeciesClassification';
import MatchAnalysis from './MatchAnalysis';
import BiodiversityContext from './BiodiversityContext';
import './ResultsPage.css';

const ResultsPage = ({ results, onNewAnalysis }) => {
  return (
    <div className="results-page">
      <div className="results-header">
        <div className="header-content">
          <h1>Taxonomic Analysis Results</h1>
          <div className="result-summary">
            <div className="primary-match">
              <h2>Primary Match</h2>
              <div className="species-info">
                <span className="common-name">{results.primaryMatch.commonName}</span>
                <span className="scientific-name">{results.primaryMatch.scientificName}</span>
              </div>
            </div>
            <div className="confidence-section">
              <div className="confidence-value">{results.primaryMatch.confidence}%</div>
              <div className="confidence-label">Confidence</div>
              <div className="confidence-bar">
                <div 
                  className="confidence-fill" 
                  style={{ width: `${results.primaryMatch.confidence}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="results-grid">
        <SpeciesClassification data={results.primaryMatch} searchType="deep" />
        <MatchAnalysis 
          alternatives={results.alternativeMatches}
          analysisData={results.analysisData}
        />
        <BiodiversityContext />
      </div>

      <div className="results-actions">
        <button className="action-btn secondary" onClick={onNewAnalysis}>
          New Analysis
        </button>
        <button className="action-btn primary">
          Export Report
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;