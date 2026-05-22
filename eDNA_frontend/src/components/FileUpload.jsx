import React, { useState } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload, onSearchType }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showSearchOptions, setShowSearchOptions] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    // Check file size (100MB = 100 * 1024 * 1024 bytes)
    const maxSize = 100 * 1024 * 1024;
    if (file.size > maxSize) {
      alert(`File size (${(file.size / (1024 * 1024)).toFixed(2)}MB) exceeds the maximum limit of 100MB.`);
      return;
    }
    setSelectedFile(file);
    onFileUpload(file);
    setShowSearchOptions(true);
  };

  const handleSearchType = (searchType) => {
    onSearchType(searchType);
    setShowSearchOptions(false);
  };

  return (
    <div className="upload-section">
      <div className="upload-container">
        <div className="upload-header">
          <h3>Genetic Sequence Analysis</h3>
          <p>Upload FASTA file for taxonomic classification</p>
        </div>
        
        <div 
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            accept=".fasta,.fas,.fa,.txt"
            onChange={handleChange}
            style={{ display: 'none' }}
          />
          
          {selectedFile && !showSearchOptions ? (
            <div className="file-selected">
              <div className="file-info">
                <strong>{selectedFile.name}</strong>
                <span>{(selectedFile.size / 1024).toFixed(2)} KB</span>
              </div>
              <div className="file-status">
                <span className="ready-indicator">✓ Ready for Analysis</span>
              </div>
            </div>
          ) : !selectedFile ? (
            <div className="upload-prompt">
              <label htmlFor="file-upload" className="upload-button">
                Browse Files
              </label>
              <span>or drag and drop</span>
            </div>
          ) : null}
        </div>

        {showSearchOptions && (
          <div className="search-options">
            <div className="search-header">
              <h4>Choose Analysis Type</h4>
              <p>Select the depth of analysis for your eDNA sample</p>
            </div>
            <div className="search-buttons">
              <button 
                className="search-button quick-search"
                onClick={() => handleSearchType('quick')}
              >
                <div className="search-icon">⚡</div>
                <div className="search-content">
                  <h5>Quick Search</h5>
                  <p>Basic taxonomic identification</p>
                  <span className="search-time">~1-2 seconds</span>
                </div>
              </button>
              <button 
                className="search-button deep-search"
                onClick={() => handleSearchType('deep')}
              >
                <div className="search-icon">🔬</div>
                <div className="search-content">
                  <h5>Deep Search</h5>
                  <p>Comprehensive analysis with ecology data</p>
                  <span className="search-time">~3-5 seconds</span>
                </div>
              </button>
            </div>
          </div>
        )}
        
        <div className="file-requirements">
          <span>FASTA format • Max 100MB</span>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;