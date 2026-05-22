import React, { useState, useEffect } from 'react';
import './QuickLoadingScreen.css';

const QuickLoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Processing sequence...",
    "Matching against core database...",
    "Generating results..."
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) {
          const newProgress = prev + 14.3; // Complete in ~0.7 seconds (faster than 0.8s timeout)
          return Math.min(100, Math.round(newProgress * 100) / 100);
        }
        return 100;
      });
    }, 100);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [steps.length]);

  return (
    <div className="quick-loading-screen">
      <div className="ocean-background">
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
        <div className="wave wave-3"></div>
      </div>
      
      <div className="quick-loading-container">
        <div className="quick-analysis-icon">
          <div className="dna-particle"></div>
          <div className="dna-particle"></div>
          <div className="dna-particle"></div>
        </div>
        
        <h2>Quick Analysis</h2>
        <p className="quick-subtitle">Fast taxonomic identification in progress</p>
        
        <div className="quick-progress-container">
          <div className="quick-progress-bar">
            <div 
              className="quick-progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
            <div className="quick-progress-glow"></div>
          </div>
          <span className="quick-progress-text">{progress}%</span>
        </div>
        
        <div className="quick-status">
          <span className="current-step">{steps[currentStep]}</span>
        </div>
      </div>
    </div>
  );
};

export default QuickLoadingScreen;
