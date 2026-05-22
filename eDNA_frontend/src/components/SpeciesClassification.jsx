import React from 'react';
import './SpeciesClassification.css';

const SpeciesClassification = ({ data, searchType }) => {
  const normalizeName = (s) => (s || '').toString().replace(/_/g, ' ');
  const statusText = data.conservationStatus || '';
  const statusClass = statusText.toLowerCase().replace(/\s+/g, '-');
  const showStatus = statusText && !/not evaluated/i.test(statusText);

  return (
    <div className="species-classification">
      <div className="container">
        <div className="container-header">
          <h3>Species Classification</h3>
          <span className={`search-type ${searchType}`}>
            {searchType === 'deep' ? 'Deep Analysis' : 'Quick Analysis'}
          </span>
        </div>

        <div className="species-main-info">
          <div className="species-image">
            <div className="image-placeholder">🔬</div>
          </div>
          <div className="species-details">
            {
              (() => {
                const c = normalizeName(data.commonName);
                const s = normalizeName(data.scientificName);
                if (c && s && c.toLowerCase() === s.toLowerCase()) {
                  return <h4>{c}</h4>;
                }
                return (
                  <>
                    <h4>{c}</h4>
                    <p className="scientific-name">{s}</p>
                  </>
                );
              })()
            }
            {/* Confidence is shown in the result header; removed duplicate display here */}
            {showStatus && (
              <div className="conservation-status">
                <span className={`status-badge ${statusClass}`}>{normalizeName(data.conservationStatus)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Search Layout */}
        {searchType === 'quick' && (
          <div className="quick-analysis-grid">
            <div className="taxonomy-container quick-card">
              <div className="card-header">
                <span className="card-icon">∷</span>
                <h4>Taxonomy</h4>
              </div>
              <div className="taxonomy-list">
                {Object.entries(data.taxonomy).slice(0, 6).map(([level, value]) => (
                  <div key={level} className="taxonomy-item">
                    <span className="taxonomy-level">{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                    <span className="taxonomy-value">{normalizeName(value)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="habitat-container quick-card">
              <div className="card-header">
                <span className="card-icon">◐</span>
                <h4>Habitat & Distribution</h4>
              </div>
              <div className="card-content">
                <p><strong>Habitat:</strong> {(normalizeName(data.habitat) || 'Freshwater rivers, streams, and tributaries with rocky or sandy substrates.')}</p>
                <p><strong>Geographic Range:</strong> {(normalizeName(data.geographicRange) || 'Native to North America, primarily found in the Great Lakes region')}</p>
              </div>
            </div>

            <div className="characteristics-container quick-card">
              <div className="card-header">
                <span className="card-icon">◆</span>
                <h4>Key Characteristics</h4>
              </div>
              <div className="card-content">
                <div className="stat-item conservation-status-item">
                  <span className="stat-label">Conservation Status</span>
                  <span className="stat-value conservation-status-full">{normalizeName(data.conservationStatus)}</span>
                </div>
                {data.diet && (
                  <div className="stat-item">
                    <span className="stat-label">Diet</span>
                    <span className="stat-value">{normalizeName(data.diet)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Deep Search Layout */}
        {searchType === 'deep' && (
          <div className="deep-analysis-container">
            <div className="deep-analysis-grid">
              <div className="taxonomy-container deep-card">
                <div className="card-header">
                  <span className="card-icon">∷</span>
                  <h4>Complete Taxonomic Classification</h4>
                </div>
                <div className="taxonomy-list">
                  {Object.entries(data.taxonomy).map(([level, value]) => (
                    <div key={level} className="taxonomy-item">
                      <span className="taxonomy-level">{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                      <span className="taxonomy-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="habitat-container deep-card">
                <div className="card-header">
                  <span className="card-icon">◐</span>
                  <h4>Habitat & Distribution</h4>
                </div>
                <div className="card-content">
                  <p className="primary-text"><strong>Habitat:</strong> {normalizeName(data.habitat) || 'Freshwater rivers, streams, and tributaries with rocky or sandy substrates. Prefers cool, well-oxygenated waters with moderate to fast current flow. Often found in areas with aquatic vegetation and fallen logs that provide cover and feeding opportunities.'}</p>
                  <p className="primary-text"><strong>Geographic Range:</strong> {normalizeName(data.geographicRange) || 'Native to North America, primarily found in the Great Lakes region, Mississippi River basin, and Atlantic coastal rivers from Canada to northern United States. Population extends from southern Ontario through the Great Lakes states and into the southeastern United States.'}</p>
                  {data.diet && <p className="primary-text"><strong>Diet:</strong> {normalizeName(data.diet)}</p>}
                </div>
              </div>
            </div>

            <div className="research-data-full-width">
              <div className="research-data-container deep-card">
                <div className="card-header">
                  <span className="card-icon">◆</span>
                  <h4>Research Data</h4>
                </div>
                <div className="card-content">
                  <p className="primary-text"><strong>Conservation Status:</strong> <span className="status-endangered">{normalizeName(data.conservationStatus)}</span></p>
                  
                  {data.analysisData?.conservationInsights && (
                    <p className="primary-text"><strong>Population:</strong> <span className="data-highlight">{normalizeName(data.analysisData.conservationInsights)}</span></p>
                  )}
                  
                  {data.physicalCharacteristics && (
                    <p className="primary-text"><strong>Morphology:</strong> <span className="data-value">{normalizeName(data.physicalCharacteristics)}</span></p>
                  )}
                  
                  {data.lifeHistory && (
                    <p className="primary-text"><strong>Life History:</strong> <span className="data-value">{normalizeName(data.lifeHistory)}</span></p>
                  )}
                  
                  {data.ecologicalRole && (
                    <p className="primary-text"><strong>Role:</strong> <span className="data-highlight">{normalizeName(data.ecologicalRole)}</span></p>
                  )}
                  
                  {data.threats && (
                    <p className="primary-text"><strong>Threats:</strong> <span className="threat-level">{normalizeName(data.threats)}</span></p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpeciesClassification;