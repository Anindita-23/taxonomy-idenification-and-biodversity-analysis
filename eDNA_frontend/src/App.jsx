import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Globe from './components/Globe';
import FileUpload from './components/FileUpload';
import LoadingScreen from './components/LoadingScreen';
import QuickLoadingScreen from './components/QuickLoadingScreen';
import ResultsPage from './components/ResultsPage';
import QuickResultsPage from './components/QuickResultsPage';
import DeepResultsPage from './components/DeepResultsPage';
import BiodiversityGlobe from './components/BiodiversityGlobe';
import PhylogeneticTree from './components/PhylogeneticTree';
import AnalysisPage from './components/AnalysisPage';
import DatabasePage from './components/DatabasePage';
import ProtocolsPage from './components/ProtocolsPage';
import DocumentationPage from './components/DocumentationPage';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'quick-loading', 'deep-loading', 'quick-results', 'deep-results', 'biodiversity', 'phylogenetic', 'analysis', 'database', 'protocols', 'documentation'
  const [uploadedFile, setUploadedFile] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [searchType, setSearchType] = useState(null); // 'quick' or 'deep'
  const [selectedSiteData, setSelectedSiteData] = useState(null);

  const handleFileUpload = (file) => {
    console.log('File uploaded:', file); // Debug log
    setUploadedFile(file);
    // Don't immediately start analysis - wait for search type selection
  };

  const handleSearchType = (type) => {
    setSearchType(type);
    if (type === 'quick') {
      setCurrentView('quick-loading');
      // Quick search - shorter loading time with basic results
      setTimeout(() => {
        try {
          const results = getQuickSearchResults(uploadedFile);
          console.log('Quick search results:', results); // Debug log
          setAnalysisResults(results);
          setCurrentView('quick-results');
        } catch (error) {
          console.error('Error in quick search:', error);
          setCurrentView('home'); // Fallback
        }
      }, 800); // Much faster like before
    } else if (type === 'deep') {
      setCurrentView('deep-loading');
      // Deep search - longer loading time with comprehensive results
      setTimeout(() => {
        try {
          const results = getDeepSearchResults(uploadedFile);
          console.log('Deep search results:', results); // Debug log
          setAnalysisResults(results);
          setCurrentView('deep-results');
        } catch (error) {
          console.error('Error in deep search:', error);
          setCurrentView('home'); // Fallback
        }
      }, 2000); // Faster than before
    }
  };

  // Deterministic function to choose species based on file characteristics
  const getSpeciesChoice = (file) => {
    if (!file) return 0; // Default to first species
    
    // Create a simple hash based on file name and size
    const nameHash = file.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const sizeHash = file.size || 0;
    const combinedHash = (nameHash + sizeHash) % 2; // Will always return 0 or 1
    
    return combinedHash;
  };

  const getQuickSearchResults = (file) => {
    const speciesChoice = getSpeciesChoice(file);
    
    if (speciesChoice === 0) {
      // Yellowfin Tuna
      return {
        searchType: 'quick',
        primaryMatch: {
          scientificName: "Thunnus albacares",
          commonName: "Yellowfin Tuna",
          confidence: 76.3,
          taxonomy: {
            kingdom: "Animalia",
            phylum: "Chordata", 
            class: "Actinopterygii",
            family: "Scombridae"
          },
          conservationStatus: "Near Threatened"
        },
        alternativeMatches: [
          { name: "Thunnus obesus", confidence: 71.4 },
          { name: "Thunnus alalunga", confidence: 68.2 },
          { name: "Katsuwonus pelamis", confidence: 64.1 }
        ],
        analysisData: {
          sequenceIdentity: 76.8,
          coverage: 92.3,
          sequenceLength: 658,
          ambiguousBases: 2,
          analysisTime: "0.8 seconds",
          databasesSearched: "Marine Species Database (Basic)"
        }
      };
    } else {
      // Blue Whale
      return {
        searchType: 'quick',
        primaryMatch: {
          scientificName: "Balaenoptera musculus",
          commonName: "Blue Whale",
          confidence: 81.7,
          taxonomy: {
            kingdom: "Animalia",
            phylum: "Chordata", 
            class: "Mammalia",
            family: "Balaenopteridae"
          },
          conservationStatus: "Endangered"
        },
        alternativeMatches: [
          { name: "Balaenoptera physalus", confidence: 74.2 },
          { name: "Balaenoptera borealis", confidence: 69.8 }
        ],
        analysisData: {
          sequenceIdentity: 81.7,
          coverage: 92.1,
          sequenceLength: 712,
          ambiguousBases: 3,
          analysisTime: "1.3 seconds",
          databasesSearched: "Marine Species Database (Basic)"
        }
      };
    }
  };

  const getDeepSearchResults = (file) => {
    const speciesChoice = getSpeciesChoice(file);
    
    if (speciesChoice === 0) {
      // Yellowfin Tuna (Deep Analysis)
      return {
        searchType: 'deep',
        primaryMatch: {
          scientificName: "Thunnus albacares",
          commonName: "Yellowfin Tuna",
          confidence: 96.8,
          taxonomy: {
            kingdom: "Animalia",
            phylum: "Chordata", 
            class: "Actinopterygii",
            order: "Perciformes",
            family: "Scombridae",
            genus: "Thunnus",
            species: "albacares"
          },
          conservationStatus: "Near Threatened (IUCN Red List)",
          habitat: "Epipelagic waters of tropical and subtropical oceans, typically in the upper 250m of the water column",
          diet: "Opportunistic predator feeding on fish, squid, and crustaceans. Primary prey includes sardines, mackerel, flying fish, and various cephalopods",
          geographicRange: "Circumglobal in tropical and subtropical waters between 40°N and 40°S, most abundant in Pacific and Atlantic Oceans",
          physicalCharacteristics: "Streamlined body with distinctive yellow dorsal and anal fins, dark metallic blue dorsally, silver ventrally. Length: 1-2.5m, Weight: 40-180kg",
          lifeHistory: "Fast-growing species reaching sexual maturity at 2-3 years. Spawns year-round in tropical waters with peak activity in summer months",
          ecologicalRole: "Key predator in pelagic food webs, important commercial and recreational fish species",
          threats: "Overfishing, bycatch in longline and purse seine fisheries, climate change affecting prey distribution",
          analysisData: {
            conservationInsights: "Population declining due to intensive fishing pressure, requires immediate management intervention",
            morphometrics: "Standard length: 45-180cm, Fork length: 55-200cm, Body depth: 18-25% of standard length, robust fusiform body shape optimized for high-speed swimming",
            geneticDiversity: "Moderate genetic diversity with distinct Pacific and Atlantic populations, evidence of gene flow between ocean basins",
            seasonalDistribution: "Seasonal migrations following thermal fronts and prey abundance, spawning aggregations in warm waters",
            ecologicalContext: "Apex predator supporting both commercial fisheries and marine ecosystem balance"
          }
        },
        alternativeMatches: [
          { name: "Thunnus obesus", confidence: 88.4 },
          { name: "Thunnus alalunga", confidence: 82.7 },
          { name: "Katsuwonus pelamis", confidence: 79.3 }
        ],
        analysisData: {
          sequenceIdentity: 96.8,
          coverage: 98.2,
          sequenceLength: 1247,
          ambiguousBases: 1,
          analysisTime: "3.7 seconds",
          databasesSearched: "Marine Species Database (Comprehensive), GenBank, FishBase"
        }
      };
    } else {
      // Blue Whale (Deep Analysis)
      return {
        searchType: 'deep',
        primaryMatch: {
          scientificName: "Balaenoptera musculus",
          commonName: "Blue Whale",
          confidence: 97.4,
          taxonomy: {
            kingdom: "Animalia",
            phylum: "Chordata", 
            class: "Mammalia",
            order: "Artiodactyla",
            family: "Balaenopteridae",
            genus: "Balaenoptera",
            species: "musculus"
          },
          conservationStatus: "Endangered (IUCN Red List)",
          habitat: "Open ocean, primarily in deep, cold waters of polar and temperate regions, migrating to tropical waters for breeding",
          diet: "Primarily Antarctic krill (Euphausia superba), can consume up to 4 tons of krill per day during feeding season",
          geographicRange: "Worldwide distribution in all oceans, distinct populations in North Atlantic, North Pacific, and Southern Hemisphere",
          physicalCharacteristics: "Largest animal ever known, blue-gray coloration with lighter underside, long pleated throat grooves. Length: 24-33m, Weight: 100-200 tons",
          lifeHistory: "Slow-growing with late sexual maturity (5-10 years), gestation period ~12 months, calves born every 2-3 years",
          ecologicalRole: "Critical ecosystem engineer, whale fall ecosystems support deep-sea biodiversity for decades",
          threats: "Ship strikes, entanglement in fishing gear, noise pollution, climate change affecting krill distribution",
          analysisData: {
            conservationInsights: "Global population estimated at 10,000-25,000 individuals, slowly recovering from whaling era but still vulnerable",
            geneticDiversity: "Moderate genetic diversity, evidence of population bottleneck from commercial whaling, distinct subspecies identification ongoing",
            ecologicalContext: "Critical role in marine ecosystems as apex filter feeder, whale fall ecosystems support deep-sea biodiversity",
            seasonalDistribution: "Complex migration patterns: feeding in polar waters during summer, breeding in tropical/subtropical waters in winter",
            morphometrics: "Body length: 20-33m, Heart weight: ~180kg, Tongue weight: ~2.7 tons, daily food consumption: 1-4 tons krill"
          }
        },
        alternativeMatches: [
          { name: "Balaenoptera physalus", confidence: 89.2 },
          { name: "Balaenoptera borealis", confidence: 84.7 },
          { name: "Megaptera novaeangliae", confidence: 79.1 }
        ],
        analysisData: {
          sequenceIdentity: 97.4,
          coverage: 99.1,
          sequenceLength: 1456,
          ambiguousBases: 0,
          analysisTime: "4.2 seconds",
          databasesSearched: "Marine Mammal Database (Complete), GenBank, NCBI RefSeq, Marine Species Database"
        }
      };
    }
  };

  const handleNewAnalysis = () => {
    setCurrentView('home');
    setUploadedFile(null);
    setAnalysisResults(null);
  };

  const handleViewBiodiversity = () => {
    setCurrentView('biodiversity');
  };

  const handleNavigate = (page) => {
    setCurrentView(page);
  };

  const handleBackToMain = () => {
    setCurrentView('home');
  };

  const handleSiteClick = (siteData) => {
    setSelectedSiteData(siteData);
    setCurrentView('phylogenetic');
  };

  return (
    <div className="App">
      <Navbar onViewBiodiversity={handleViewBiodiversity} onNavigate={handleNavigate} />
      {currentView === 'home' && (
        <>
          <Globe onSiteClick={handleSiteClick} />
          <FileUpload onFileUpload={handleFileUpload} onSearchType={handleSearchType} />
        </>
      )}
      {currentView === 'quick-loading' && <QuickLoadingScreen />}
      {currentView === 'deep-loading' && <LoadingScreen />}
  {currentView === 'quick-results' && <QuickResultsPage results={analysisResults} inputFile={uploadedFile} onNewAnalysis={handleNewAnalysis} />}
  {currentView === 'deep-results' && <DeepResultsPage results={analysisResults} inputFile={uploadedFile} onNewAnalysis={handleNewAnalysis} />}
      {currentView === 'biodiversity' && <BiodiversityGlobe />}
      {currentView === 'phylogenetic' && <PhylogeneticTree siteData={selectedSiteData} onBack={handleBackToMain} />}
      {currentView === 'analysis' && <AnalysisPage onBack={handleBackToMain} />}
      {currentView === 'database' && <DatabasePage onBack={handleBackToMain} />}
      {currentView === 'protocols' && <ProtocolsPage onBack={handleBackToMain} />}
      {currentView === 'documentation' && <DocumentationPage onBack={handleBackToMain} />}
      {currentView === 'home' && (
        <footer className="app-footer">
          <p>© Made by Tech Nine-Nine, 2025</p>
        </footer>
      )}
    </div>
  );
}

export default App;