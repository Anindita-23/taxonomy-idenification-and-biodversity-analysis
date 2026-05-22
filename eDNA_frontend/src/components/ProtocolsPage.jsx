import React from 'react';
import './InfoPage.css';

const ProtocolsPage = ({ onBack }) => {
  return (
    <div className="info-page-container">
      <div className="info-page-content">
        <button onClick={onBack} className="back-button">
          ← Back to Main
        </button>
        
        <div className="page-header">
          <h1>eDNA Protocols</h1>
          <p>Standardized protocols for environmental DNA sampling and analysis</p>
        </div>

        <div className="protocol-categories">
          <div className="protocol-category">
            <h2>🌊 Field Sampling</h2>
            <div className="protocol-list">
              <div className="protocol-item">
                <h4>Water Sample Collection</h4>
                <p>Standardized protocol for collecting water samples for eDNA analysis in marine environments</p>
                <div className="protocol-meta">
                  <span>Duration: 2-4 hours</span>
                  <span>Equipment: Niskin bottles, filtration unit</span>
                </div>
              </div>
              <div className="protocol-item">
                <h4>Sediment Core Sampling</h4>
                <p>Guidelines for collecting sediment cores for analysis of preserved eDNA in marine substrates</p>
                <div className="protocol-meta">
                  <span>Duration: 1-2 hours</span>
                  <span>Equipment: Core sampler, preservation buffers</span>
                </div>
              </div>
              <div className="protocol-item">
                <h4>Sample Preservation</h4>
                <p>Best practices for preserving eDNA samples during transport and storage</p>
                <div className="protocol-meta">
                  <span>Duration: 30 minutes</span>
                  <span>Equipment: Ethanol, freezer, dry ice</span>
                </div>
              </div>
            </div>
          </div>

          <div className="protocol-category">
            <h2>🧪 Laboratory Processing</h2>
            <div className="protocol-list">
              <div className="protocol-item">
                <h4>DNA Extraction</h4>
                <p>Optimized DNA extraction protocols for marine eDNA samples with PCR inhibitor removal</p>
                <div className="protocol-meta">
                  <span>Duration: 3-4 hours</span>
                  <span>Equipment: DNeasy PowerWater Kit</span>
                </div>
              </div>
              <div className="protocol-item">
                <h4>PCR Amplification</h4>
                <p>Multi-marker PCR protocols for amplifying target gene regions (COI, 12S, 16S, 18S)</p>
                <div className="protocol-meta">
                  <span>Duration: 2-3 hours</span>
                  <span>Equipment: Thermocycler, primers, polymerase</span>
                </div>
              </div>
              <div className="protocol-item">
                <h4>Library Preparation</h4>
                <p>High-throughput sequencing library preparation for Illumina platforms</p>
                <div className="protocol-meta">
                  <span>Duration: 6-8 hours</span>
                  <span>Equipment: Illumina library prep kit</span>
                </div>
              </div>
            </div>
          </div>

          <div className="protocol-category">
            <h2>💻 Bioinformatics</h2>
            <div className="protocol-list">
              <div className="protocol-item">
                <h4>Sequence Quality Control</h4>
                <p>Quality assessment and filtering of raw sequencing data using FASTQC and Trimmomatic</p>
                <div className="protocol-meta">
                  <span>Duration: 1-2 hours</span>
                  <span>Software: FASTQC, Trimmomatic</span>
                </div>
              </div>
              <div className="protocol-item">
                <h4>OTU Clustering</h4>
                <p>Operational taxonomic unit clustering and chimera removal using USEARCH/VSEARCH</p>
                <div className="protocol-meta">
                  <span>Duration: 2-4 hours</span>
                  <span>Software: USEARCH, VSEARCH</span>
                </div>
              </div>
              <div className="protocol-item">
                <h4>Taxonomic Assignment</h4>
                <p>Species identification using BLAST and custom reference databases</p>
                <div className="protocol-meta">
                  <span>Duration: 1-3 hours</span>
                  <span>Software: BLAST, QIIME2</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="quality-standards">
          <h2>Quality Standards</h2>
          <div className="standards-grid">
            <div className="standard-item">
              <h4>🎯 Contamination Control</h4>
              <ul>
                <li>Negative controls in field and lab</li>
                <li>Sterile sampling equipment</li>
                <li>Separate clean/dirty work areas</li>
                <li>Regular equipment decontamination</li>
              </ul>
            </div>
            <div className="standard-item">
              <h4>📊 Quantitative Standards</h4>
              <ul>
                <li>Standard curves for quantification</li>
                <li>Spike-in controls for efficiency</li>
                <li>Replicate sampling (n≥3)</li>
                <li>Statistical power analysis</li>
              </ul>
            </div>
            <div className="standard-item">
              <h4>✅ Validation Procedures</h4>
              <ul>
                <li>Method validation studies</li>
                <li>Inter-laboratory comparisons</li>
                <li>Reference material testing</li>
                <li>Limit of detection studies</li>
              </ul>
            </div>
            <div className="standard-item">
              <h4>📝 Documentation</h4>
              <ul>
                <li>Complete metadata recording</li>
                <li>Chain of custody forms</li>
                <li>Environmental data logging</li>
                <li>Protocol deviation tracking</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="protocol-downloads">
          <h2>Download Protocols</h2>
          <div className="download-grid">
            <div className="download-item">
              <h4>Complete Protocol Package</h4>
              <p>All protocols in a comprehensive PDF format</p>
              <button className="download-button">📄 Download PDF (2.3 MB)</button>
            </div>
            <div className="download-item">
              <h4>Field Data Sheets</h4>
              <p>Printable data collection forms for field sampling</p>
              <button className="download-button">📋 Download Forms (0.8 MB)</button>
            </div>
            <div className="download-item">
              <h4>Lab Worksheets</h4>
              <p>Laboratory tracking sheets and QC checklists</p>
              <button className="download-button">🧪 Download Sheets (1.1 MB)</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProtocolsPage;
