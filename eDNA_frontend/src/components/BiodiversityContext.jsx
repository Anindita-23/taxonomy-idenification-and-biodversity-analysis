import React from 'react';
import './BiodiversityContext.css';

const BiodiversityContext = ({ primaryMatch = {} }) => {
  const normalizeName = (s) => (s || '').toString().replace(/_/g, ' ');
  const habitat = primaryMatch.habitat || primaryMatch.taxonomy?.habitat || 'Unknown';
  const geo = primaryMatch.geographicRange || 'Unknown';
  const diet = primaryMatch.diet || 'Unknown';
  const role = primaryMatch.ecologicalRole || 'Unknown ecological role';
  const threats = primaryMatch.threats || 'None recorded';
  const conservation = primaryMatch.conservationStatus || 'Not evaluated';

  // Simple heuristics for associated species based on kingdom/class
  const associated = [];
  const kingdom = primaryMatch.taxonomy?.kingdom || '';
  const cls = primaryMatch.taxonomy?.class || '';
  if (/bacteria/i.test(kingdom)) {
    associated.push(normalizeName('Marine microbial community'));
    associated.push(normalizeName('Detritus-associated fauna'));
  } else if (/animalia/i.test(kingdom)) {
    if (/Scyphozoa|Anthozoa/i.test(cls)) {
      associated.push(normalizeName('Zooplankton'));
      associated.push(normalizeName('Small fish and invertebrates'));
    } else if (/Nematoda/i.test(cls)) {
      associated.push(normalizeName('Soil microfauna'));
      associated.push(normalizeName('Decomposer bacteria'));
    } else {
      associated.push(normalizeName('Co-occurring reef/fish species'));
      associated.push(normalizeName('Prey species'));
    }
  } else if (/chromista|bacillariophyta/i.test(primaryMatch.taxonomy?.phylum || '')) {
    associated.push(normalizeName('Other phytoplankton'));
    associated.push(normalizeName('Primary consumers (zooplankton)'));
  } else {
    associated.push(normalizeName('Local community members'));
  }

  const tempDesc = /cold|polar|frigid/i.test(habitat)
    ? normalizeName('Presence suggests cold-adapted community (≤5°C)')
    : (/tropical|warm|subtropical/i.test(habitat) ? normalizeName('Presence suggests warm water masses (>15°C)') : normalizeName('Temperature preference varies by region'));

  return (
    <div className="container biodiversity-context">
      <div className="container-header">
        <h3>Biodiversity Context</h3>
      </div>

      <div className="ecological-role">
        <h5>Ecological Role</h5>
        <div className="role-description">
          <p><strong>Role:</strong> {normalizeName(role)}</p>
          <p><strong>Feeding:</strong> {normalizeName(diet)}</p>
          <p><strong>Conservation Status:</strong> {normalizeName(conservation)}</p>
        </div>
      </div>

      <div className="associated-species">
        <h5>Associated Species</h5>
        <div className="species-network">
          {associated.map((name, i) => (
            <div key={i} className="associated-item">
              <span className="species-name">{name}</span>
              <span className="relationship">Associated</span>
            </div>
          ))}
        </div>
      </div>

      <div className="environmental-indicators">
        <h5>Environmental Significance</h5>
        <div className="indicator-list">
          <div className="indicator-item">
            <span className="indicator-icon">🌡️</span>
            <div className="indicator-text">
              <strong>Temperature Indicator:</strong> {tempDesc}
            </div>
          </div>
          <div className="indicator-item">
            <span className="indicator-icon">🐟</span>
            <div className="indicator-text">
              <strong>Ecosystem Health:</strong> {primaryMatch.ecologicalRole ? normalizeName('Consistent with known ecological role') : normalizeName('Varies')}
            </div>
          </div>
          <div className="indicator-item">
            <span className="indicator-icon">⚠️</span>
            <div className="indicator-text">
              <strong>Threats:</strong> {normalizeName(threats)}
            </div>
          </div>
        </div>
      </div>

      <div className="research-significance">
        <h5>Research & Conservation</h5>
        <div className="research-info">
          <p><strong>Geographic Range:</strong> {normalizeName(geo)}</p>
          {primaryMatch.analysisData?.conservationInsights && (
            <p><strong>Research Note:</strong> {normalizeName(primaryMatch.analysisData.conservationInsights)}</p>
          )}
          {primaryMatch.physicalCharacteristics && (
            <p><strong>Morphology:</strong> {normalizeName(primaryMatch.physicalCharacteristics)}</p>
          )}
        </div>
      </div>

      <div className="external-links">
        <h5>External Resources</h5>
        <div className="link-buttons">
          <button className="external-link">NCBI Database</button>
          <button className="external-link">BOLD Systems</button>
          <button className="external-link">Encyclopedia of Life</button>
          <button className="external-link">IUCN Red List</button>
        </div>
      </div>
    </div>
  );
};

export default BiodiversityContext;