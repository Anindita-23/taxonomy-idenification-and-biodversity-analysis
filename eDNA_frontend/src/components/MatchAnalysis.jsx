import React from 'react';
import './MatchAnalysis.css';

const MatchAnalysis = ({ alternatives = [], analysisData = {}, primaryMatch = {} }) => {
  const normalizeName = (s) => (s || '').toString().replace(/_/g, ' ');
  const seqId = analysisData.sequenceIdentity ?? null;
  const cov = analysisData.coverage ?? null;

  const qualityLabel = (() => {
    if (seqId === null || cov === null) return 'Unknown';
    const score = (Number(seqId) + Number(cov)) / 2;
    if (score >= 90) return 'High';
    if (score >= 75) return 'Moderate';
    return 'Low';
  })();

  const habitat = primaryMatch.habitat || analysisData.habitat || 'Unknown';
  const geographicRange = primaryMatch.geographicRange || analysisData.geographicRange || 'Unknown';
  const depthRange = analysisData.depthRange || (/(deep|benthic|pelagic)/i.test(habitat) ? 'Deep waters' : 'Surface to 250m');
  const tempRange = analysisData.temperatureRange || (/(cold|polar|frigid)/i.test(habitat) ? '≤5°C' : (/(tropical|warm|subtropical)/i.test(habitat) ? '15-31°C' : 'Varies'));

  const tempDesc = /(cold|polar|frigid)/i.test(habitat)
    ? 'Presence suggests cold-adapted community (≤5°C)'
    : (/(tropical|warm|subtropical)/i.test(habitat) ? 'Presence suggests warm water masses (>15°C)' : 'Temperature preference varies by region');
  return (
    <div className="container match-analysis">
      <div className="container-header">
        <h3>Match Analysis</h3>
      </div>

      <div className="analysis-metrics">
        <div className="metric-grid">
          <div className="metric-item">
            <span className="metric-label">Sequence Identity</span>
            <span className="metric-value">{analysisData.sequenceIdentity}%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Coverage</span>
            <span className="metric-value">{analysisData.coverage}%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Sequence Length</span>
            <span className="metric-value">{analysisData.sequenceLength} bp</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Quality Score</span>
            <span className="metric-value">{qualityLabel}</span>
          </div>
        </div>
      </div>

      <div className="alternative-matches">
        <h5>Alternative Matches</h5>
        <div className="alternatives-list">
          {alternatives.map((match, index) => (
            <div key={index} className="alternative-item">
              <div className="alternative-info">
                <span className="alternative-name">{normalizeName(match.name)}</span>
                <span className="alternative-confidence">{match.confidence}%</span>
              </div>
              <div className="confidence-bar-small">
                <div 
                  className="confidence-fill-small" 
                  style={{ width: `${match.confidence}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="geographic-distribution">
        <h5>Geographic Distribution</h5>
        <div className="distribution-info">
          <div className="distribution-item">
            <span className="distribution-label">Primary Habitat:</span>
            <span className="distribution-value">{normalizeName(habitat)}</span>
          </div>
          <div className="distribution-item">
            <span className="distribution-label">Geographic Range:</span>
            <span className="distribution-value">{normalizeName(geographicRange)}</span>
          </div>
          <div className="distribution-item">
            <span className="distribution-label">Depth Range:</span>
            <span className="distribution-value">{depthRange}</span>
          </div>
          <div className="distribution-item">
            <span className="distribution-label">Temperature Range:</span>
            <span className="distribution-value">{tempRange}</span>
          </div>
        </div>
      </div>

      <div className="quality-indicators">
        <h5>Quality Assessment</h5>
        <div className="quality-items">
          <div className="quality-item">
            <div className="quality-icon temperature">T</div>
            <div className="quality-content">
              <span className="quality-title">Temperature Indicator</span>
              <span className="quality-desc">{tempDesc}</span>
            </div>
          </div>
          <div className="quality-item">
            <div className="quality-icon ecosystem">E</div>
            <div className="quality-content">
              <span className="quality-title">Ecosystem Health</span>
              <span className="quality-desc">{qualityLabel === 'High' ? 'Strong ecological signal — consistent with known habitat' : (qualityLabel === 'Moderate' ? 'Moderate signal — corroborate with additional samples' : 'Weak signal — treat results cautiously')}</span>
            </div>
          </div>
          <div className={`quality-item ${qualityLabel === 'Low' ? 'warning' : ''}`}>
            <div className="quality-icon warning-icon">!</div>
            <div className="quality-content">
              <span className="quality-title">Data Confidence</span>
              <span className="quality-desc">{qualityLabel} confidence — sequence identity: {seqId ?? 'n/a'}%, coverage: {cov ?? 'n/a'}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchAnalysis;