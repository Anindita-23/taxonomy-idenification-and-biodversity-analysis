import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    "Initializing deep analysis pipeline...",
    "Processing DNA sequences with high precision...",
    "Searching comprehensive genomic databases...",
    "Performing phylogenetic analysis...",
    "Cross-referencing ecological databases...",
    "Analyzing biogeographic patterns...",
    "Calculating confidence intervals...",
    "Generating comprehensive species profile...",
    "Finalizing research-grade results..."
  ];

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 450);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) {
          const newProgress = prev + 5.56; // Complete in ~1.8 seconds (faster than 2s timeout)
          return Math.min(100, Math.round(newProgress * 100) / 100);
        }
        return 100;
      });
    }, 100);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [steps.length]);

  return (
    <div className="loading-screen">
      <div className="ocean-depth-background">
        <div className="research-vessel"></div>
        <div className="deep-current deep-current-1"></div>
        <div className="deep-current deep-current-2"></div>
        <div className="deep-current deep-current-3"></div>
      </div>
      
      <div className="loading-container">
        <div className="research-equipment">
          <div className="dna-sequencer">
            <div className="sequencer-light sequencer-light-1"></div>
            <div className="sequencer-light sequencer-light-2"></div>
            <div className="sequencer-light sequencer-light-3"></div>
            <div className="dna-helix">
              <div className="helix-strand strand-1"></div>
              <div className="helix-strand strand-2"></div>
            </div>
          </div>
        </div>
        
        <h2>Deep eDNA Analysis</h2>
        <p className="analysis-subtitle">Comprehensive taxonomic and ecological profiling</p>
        
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
            <div className="progress-waves"></div>
          </div>
          <span className="progress-text">{Math.floor(progress)}%</span>
        </div>
        
        <div className="loading-steps">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`loading-step ${index <= currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
            >
              <div className="step-indicator">
                {index < currentStep ? '✓' : index === currentStep ? '🔬' : '○'}
              </div>
              <span>{step}</span>
            </div>
          ))}
        </div>
        
        <div className="research-info">
          <div className="database-status">
            <span>Accessing marine genomics databases</span>
            <span>Processing high-resolution sequences</span>
            <span>Integrating ecological data</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;