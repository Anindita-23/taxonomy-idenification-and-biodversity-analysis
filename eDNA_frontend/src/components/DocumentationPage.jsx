import React from 'react';
import './InfoPage.css';

const DocumentationPage = ({ onBack }) => {
  return (
    <div className="info-page-container">
      <div className="info-page-content">
        <button onClick={onBack} className="back-button">
          ← Back to Main
        </button>
        
        <div className="page-header">
          <h1>Documentation</h1>
          <p>Comprehensive guides and resources for the eDNA analysis platform</p>
        </div>

        <div className="doc-sections">
          <div className="doc-section">
            <h2>Getting Started</h2>
            <div className="doc-list">
              <div className="doc-item">
                <h4>Platform Overview</h4>
                <p>Introduction to the eDNA analysis platform features and capabilities</p>
                <span className="doc-type">Guide • 15 min read</span>
              </div>
              <div className="doc-item">
                <h4>Quick Start Tutorial</h4>
                <p>Step-by-step tutorial for your first eDNA analysis project</p>
                <span className="doc-type">Tutorial • 30 min</span>
              </div>
              <div className="doc-item">
                <h4>Account Setup</h4>
                <p>Creating your account and configuring analysis preferences</p>
                <span className="doc-type">Guide • 10 min read</span>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>Analysis Guides</h2>
            <div className="doc-list">
              <div className="doc-item">
                <h4>Data Upload Guidelines</h4>
                <p>Supported file formats, data requirements, and upload procedures</p>
                <span className="doc-type">Reference • 20 min read</span>
              </div>
              <div className="doc-item">
                <h4>Taxonomic Classification</h4>
                <p>Understanding classification algorithms and confidence scores</p>
                <span className="doc-type">Technical • 25 min read</span>
              </div>
              <div className="doc-item">
                <h4>Biodiversity Metrics</h4>
                <p>Interpretation of alpha and beta diversity indices</p>
                <span className="doc-type">Guide • 30 min read</span>
              </div>
              <div className="doc-item">
                <h4>Statistical Analysis</h4>
                <p>Advanced statistical methods and interpretation guidelines</p>
                <span className="doc-type">Technical • 45 min read</span>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>Technical Reference</h2>
            <div className="doc-list">
              <div className="doc-item">
                <h4>API Documentation</h4>
                <p>Complete API reference for programmatic access</p>
                <span className="doc-type">API • Interactive</span>
              </div>
              <div className="doc-item">
                <h4>Database Schema</h4>
                <p>Reference database structure and metadata fields</p>
                <span className="doc-type">Reference • 15 min read</span>
              </div>
              <div className="doc-item">
                <h4>Algorithm Details</h4>
                <p>Technical specifications of analysis algorithms and pipelines</p>
                <span className="doc-type">Technical • 60 min read</span>
              </div>
              <div className="doc-item">
                <h4>System Requirements</h4>
                <p>Hardware and software requirements for optimal performance</p>
                <span className="doc-type">Reference • 5 min read</span>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>Help & Support</h2>
            <div className="doc-list">
              <div className="doc-item">
                <h4>Frequently Asked Questions</h4>
                <p>Common questions and troubleshooting solutions</p>
                <span className="doc-type">FAQ • Browse by topic</span>
              </div>
              <div className="doc-item">
                <h4>Video Tutorials</h4>
                <p>Step-by-step video guides for platform features</p>
                <span className="doc-type">Video • 12 tutorials</span>
              </div>
              <div className="doc-item">
                <h4>Best Practices</h4>
                <p>Recommended workflows and optimization tips</p>
                <span className="doc-type">Guide • 35 min read</span>
              </div>
              <div className="doc-item">
                <h4>Contact Support</h4>
                <p>Get help from our technical support team</p>
                <span className="doc-type">Support • 24/7 available</span>
              </div>
            </div>
          </div>
        </div>

        <div className="resource-library">
          <h2>Resource Library</h2>
          <div className="resource-grid">
            <div className="resource-item">
              <div className="resource-icon">📚</div>
              <h4>Scientific Publications</h4>
              <p>Peer-reviewed papers citing our platform and methodologies</p>
              <div className="resource-stats">156 publications</div>
            </div>
            <div className="resource-item">
              <div className="resource-icon">🎥</div>
              <h4>Webinar Series</h4>
              <p>Monthly webinars on eDNA analysis topics and platform updates</p>
              <div className="resource-stats">24 webinars</div>
            </div>
            <div className="resource-item">
              <div className="resource-icon">📖</div>
              <h4>Case Studies</h4>
              <p>Real-world applications and success stories from research projects</p>
              <div className="resource-stats">18 case studies</div>
            </div>
            <div className="resource-item">
              <div className="resource-icon">💡</div>
              <h4>Tips & Tricks</h4>
              <p>Expert tips for optimizing your eDNA analysis workflows</p>
              <div className="resource-stats">42 tips</div>
            </div>
          </div>
        </div>

        <div className="changelog">
          <h2>Platform Updates</h2>
          <div className="changelog-list">
            <div className="changelog-item">
              <div className="version">v2.3.1</div>
              <div className="changelog-content">
                <h4>Sepetmber 30, 2025</h4>
                <ul>
                  <li>Enhanced biodiversity visualization with heatmap support</li>
                  <li>Improved statistical analysis performance</li>
                  <li>Added new marine reference database entries</li>
                  <li>Bug fixes for large dataset processing</li>
                </ul>
              </div>
            </div>
            <div className="changelog-item">
              <div className="version">v2.3.0</div>
              <div className="changelog-content">
                <h4>September 26, 2025</h4>
                <ul>
                  <li>New temporal analysis features</li>
                  <li>Enhanced API with batch processing</li>
                  <li>Improved user interface responsiveness</li>
                  <li>Added export options for analysis results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="quick-links">
          <h2>Quick Links</h2>
          <div className="links-grid">
            <button className="quick-link-button">API Keys</button>
            <button className="quick-link-button">Sample Data</button>
            <button className="quick-link-button">Training Materials</button>
            <button className="quick-link-button">Community Forum</button>
            <button className="quick-link-button">Report Bug</button>
            <button className="quick-link-button">Feature Request</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentationPage;
