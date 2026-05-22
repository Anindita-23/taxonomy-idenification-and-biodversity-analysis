import React from 'react';
import './InfoPage.css';

const AnalysisPage = ({ onBack }) => {
  return (
    <div className="info-page-container">
      <div className="info-page-content">
        <button onClick={onBack} className="back-button">
          ← Back to Main
        </button>
        
        <div className="page-header">
          <h1>Analysis Dashboard</h1>
          <p>Advanced genomic analysis tools and methodologies</p>
        </div>

        <div className="content-grid">
          <div className="content-card">
            <h3>DNA Sequencing Analysis</h3>
            <p>
              Comprehensive analysis of environmental DNA samples using advanced sequencing 
              technologies. Our platform supports various sequencing protocols including 
              16S rRNA, 18S rRNA, and COI metabarcoding.
            </p>
            <div className="feature-list">
              <span className="feature">Quality Control</span>
              <span className="feature">Taxonomic Assignment</span>
              <span className="feature">Diversity Analysis</span>
            </div>
          </div>

          <div className="content-card">
            <h3>Statistical Analysis</h3>
            <p>
              Advanced statistical methods for biodiversity assessment, including 
              alpha and beta diversity calculations, ordination analysis, and 
              community structure evaluation.
            </p>
            <div className="feature-list">
              <span className="feature">Alpha Diversity</span>
              <span className="feature">Beta Diversity</span>
              <span className="feature">PERMANOVA</span>
            </div>
          </div>

          <div className="content-card">
            <h3>Environmental Correlation</h3>
            <p>
              Correlate species abundance patterns with environmental variables 
              such as temperature, pH, salinity, and nutrient levels to understand 
              ecosystem dynamics.
            </p>
            <div className="feature-list">
              <span className="feature">Environmental Variables</span>
              <span className="feature">Correlation Analysis</span>
              <span className="feature">Predictive Modeling</span>
            </div>
          </div>

          <div className="content-card">
            <h3>Temporal Analysis</h3>
            <p>
              Track biodiversity changes over time with our temporal analysis tools. 
              Identify seasonal patterns, long-term trends, and environmental impacts 
              on marine ecosystems.
            </p>
            <div className="feature-list">
              <span className="feature">Time Series</span>
              <span className="feature">Trend Analysis</span>
              <span className="feature">Seasonal Patterns</span>
            </div>
          </div>
        </div>

        <div className="analysis-workflow">
          <h2>Analysis Workflow</h2>
          <div className="workflow-steps">
            <div className="workflow-step">
              <div className="step-number">1</div>
              <h4>Data Upload</h4>
              <p>Upload your eDNA sequencing data in FASTQ format</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">2</div>
              <h4>Quality Control</h4>
              <p>Automated quality assessment and filtering</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">3</div>
              <h4>Taxonomic Assignment</h4>
              <p>Species identification using reference databases</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">4</div>
              <h4>Analysis & Visualization</h4>
              <p>Statistical analysis and interactive visualizations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;
