import React from 'react';
import './InfoPage.css';

const DatabasePage = ({ onBack }) => {
  return (
    <div className="info-page-container">
      <div className="info-page-content">
        <button onClick={onBack} className="back-button">
          ← Back to Main
        </button>
        
        <div className="page-header">
          <h1>Reference Database</h1>
          <p>Comprehensive molecular reference databases for taxonomic identification</p>
        </div>

        <div className="database-stats">
          <div className="stat-card">
            <h3>Species Records</h3>
            <div className="stat-number">847,632</div>
          </div>
          <div className="stat-card">
            <h3>Marine Species</h3>
            <div className="stat-number">234,891</div>
          </div>
          <div className="stat-card">
            <h3>Sequences</h3>
            <div className="stat-number">2.4M</div>
          </div>
          <div className="stat-card">
            <h3>Coverage</h3>
            <div className="stat-number">98.7%</div>
          </div>
        </div>

        <div className="content-grid">
          <div className="content-card">
            <h3>Marine Vertebrates</h3>
            <p>
              Comprehensive database of marine fish, mammals, reptiles, and birds 
              with COI and 12S rRNA sequences for accurate species identification 
              in coastal and open ocean environments.
            </p>
            <div className="database-info">
              <span>45,328 species • COI, 12S • 99.2% coverage</span>
            </div>
          </div>

          <div className="content-card">
            <h3>Marine Invertebrates</h3>
            <p>
              Extensive collection of marine invertebrates including crustaceans, 
              mollusks, cnidarians, and echinoderms with 18S rRNA and COI markers 
              for biodiversity assessment.
            </p>
            <div className="database-info">
              <span>156,782 species • 18S, COI • 97.8% coverage</span>
            </div>
          </div>

          <div className="content-card">
            <h3>Marine Microorganisms</h3>
            <p>
              Curated database of marine bacteria, archaea, and protists using 
              16S rRNA, 18S rRNA sequences for microbial community analysis 
              and ecosystem function studies.
            </p>
            <div className="database-info">
              <span>89,445 taxa • 16S, 18S • 96.5% coverage</span>
            </div>
          </div>

          <div className="content-card">
            <h3>Marine Plants & Algae</h3>
            <p>
              Complete reference for marine plants, macroalgae, and phytoplankton 
              with rbcL, 18S rRNA markers for primary producer identification 
              and productivity assessment.
            </p>
            <div className="database-info">
              <span>23,156 species • rbcL, 18S • 98.1% coverage</span>
            </div>
          </div>
        </div>

        <div className="database-features">
          <h2>Database Features</h2>
          <div className="feature-grid">
            <div className="feature-item">
              <div className="feature-icon">🔍</div>
              <h4>Advanced Search</h4>
              <p>Search by taxonomy, location, sequence similarity, or environmental parameters</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📈</div>
              <h4>Real-time Updates</h4>
              <p>Database updated weekly with latest taxonomic classifications and new sequences</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌍</div>
              <h4>Global Coverage</h4>
              <p>Sequences from all major marine ecosystems and biogeographic regions</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✅</div>
              <h4>Quality Assured</h4>
              <p>All sequences manually curated and validated by taxonomic experts</p>
            </div>
          </div>
        </div>

        <div className="recent-updates">
          <h2>Recent Database Updates</h2>
          <div className="update-list">
            <div className="update-item">
              <div className="update-date">Sept 30, 2025</div>
              <div className="update-content">
                <h4>Antarctic Marine Species</h4>
                <p>Added 1,247 new Antarctic marine species sequences from recent expeditions</p>
              </div>
            </div>
            <div className="update-item">
              <div className="update-date">Sept 29, 2025</div>
              <div className="update-content">
                <h4>Deep-Sea Taxonomy Update</h4>
                <p>Updated taxonomic classifications for 856 deep-sea invertebrate species</p>
              </div>
            </div>
            <div className="update-item">
              <div className="update-date">Sept 28, 2025</div>
              <div className="update-content">
                <h4>Coral Reef Database</h4>
                <p>Enhanced coral reef species database with 2,134 new sequences</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabasePage;
