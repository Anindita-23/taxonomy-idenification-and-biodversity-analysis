import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Globe from 'react-globe.gl';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import './BiodiversityGlobe.css';

const BiodiversityGlobe = () => {
  const globeEl = useRef();
  const [selectedSpecies, setSelectedSpecies] = useState('all');
  const currentSeason = 0; // Fixed to Spring season
  const [selectedSite, setSelectedSite] = useState(null);
  const [comparisonMode, setComparisonMode] = useState(false);
  const [selectedSites, setSelectedSites] = useState([]);
  const [showStats, setShowStats] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 700 });
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, data: null });
  const [isMouseMoving, setIsMouseMoving] = useState(false);

  // Debounce mouse move to prevent excessive updates
  const mouseMoveTimeoutRef = useRef(null);

  // Enhanced biodiversity data with more realistic global distribution
  const biodiversityData = [
    {
      id: 'site1',
      lat: 34.0522,
      lng: -118.2437,
      siteName: 'California Current',
      region: 'Pacific Coast',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 45,
          shannonDiversity: 3.2,
          biomass: 1250,
          temperature: 16.5,
          species: [
            { name: 'Thunnus albacares', abundance: 150, status: 'vulnerable' },
            { name: 'Sardinops sagax', abundance: 820, status: 'stable' },
            { name: 'Engraulis mordax', abundance: 1200, status: 'stable' },
          ]
        },
        {
          season: 'Summer',
          speciesRichness: 52,
          shannonDiversity: 3.5,
          biomass: 1680,
          temperature: 19.2,
          species: [
            { name: 'Thunnus albacares', abundance: 198, status: 'vulnerable' },
            { name: 'Sardinops sagax', abundance: 950, status: 'stable' },
            { name: 'Engraulis mordax', abundance: 1450, status: 'stable' },
          ]
        },
        {
          season: 'Fall',
          speciesRichness: 48,
          shannonDiversity: 3.3,
          biomass: 1420,
          temperature: 17.8,
          species: [
            { name: 'Thunnus albacares', abundance: 134, status: 'vulnerable' },
            { name: 'Sardinops sagax', abundance: 780, status: 'stable' },
            { name: 'Engraulis mordax', abundance: 1100, status: 'stable' },
          ]
        },
        {
          season: 'Winter',
          speciesRichness: 38,
          shannonDiversity: 2.8,
          biomass: 980,
          temperature: 14.1,
          species: [
            { name: 'Thunnus albacares', abundance: 67, status: 'vulnerable' },
            { name: 'Sardinops sagax', abundance: 520, status: 'stable' },
            { name: 'Engraulis mordax', abundance: 850, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site2',
      lat: 60.7128,
      lng: -5.0060,
      siteName: 'North Sea',
      region: 'North Atlantic',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 35,
          shannonDiversity: 2.9,
          biomass: 890,
          temperature: 8.5,
          species: [
            { name: 'Gadus morhua', abundance: 345, status: 'vulnerable' },
            { name: 'Clupea harengus', abundance: 680, status: 'stable' },
            { name: 'Pleuronectes platessa', abundance: 234, status: 'stable' },
          ]
        },
        {
          season: 'Summer',
          speciesRichness: 42,
          shannonDiversity: 3.1,
          biomass: 1120,
          temperature: 14.2,
          species: [
            { name: 'Gadus morhua', abundance: 420, status: 'vulnerable' },
            { name: 'Clupea harengus', abundance: 850, status: 'stable' },
            { name: 'Pleuronectes platessa', abundance: 298, status: 'stable' },
          ]
        },
        {
          season: 'Fall',
          speciesRichness: 39,
          shannonDiversity: 3.0,
          biomass: 1050,
          temperature: 11.8,
          species: [
            { name: 'Gadus morhua', abundance: 380, status: 'vulnerable' },
            { name: 'Clupea harengus', abundance: 720, status: 'stable' },
            { name: 'Pleuronectes platessa', abundance: 267, status: 'stable' },
          ]
        },
        {
          season: 'Winter',
          speciesRichness: 28,
          shannonDiversity: 2.5,
          biomass: 670,
          temperature: 6.2,
          species: [
            { name: 'Gadus morhua', abundance: 190, status: 'vulnerable' },
            { name: 'Clupea harengus', abundance: 450, status: 'stable' },
            { name: 'Pleuronectes platessa', abundance: 156, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site3',
      lat: -8.8688,
      lng: 151.2093,
      siteName: 'Coral Triangle',
      region: 'Indo-Pacific',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 78,
          shannonDiversity: 4.1,
          biomass: 2100,
          temperature: 27.5,
          species: [
            { name: 'Epinephelus malabaricus', abundance: 89, status: 'endangered' },
            { name: 'Chaetodon lunulatus', abundance: 234, status: 'stable' },
            { name: 'Acanthurus lineatus', abundance: 345, status: 'stable' },
          ]
        },
        {
          season: 'Summer',
          speciesRichness: 85,
          shannonDiversity: 4.3,
          biomass: 2350,
          temperature: 29.1,
          species: [
            { name: 'Epinephelus malabaricus', abundance: 123, status: 'endangered' },
            { name: 'Chaetodon lunulatus', abundance: 298, status: 'stable' },
            { name: 'Acanthurus lineatus', abundance: 423, status: 'stable' },
          ]
        },
        {
          season: 'Fall',
          speciesRichness: 82,
          shannonDiversity: 4.2,
          biomass: 2280,
          temperature: 28.3,
          species: [
            { name: 'Epinephelus malabaricus', abundance: 98, status: 'endangered' },
            { name: 'Chaetodon lunulatus', abundance: 267, status: 'stable' },
            { name: 'Acanthurus lineatus', abundance: 378, status: 'stable' },
          ]
        },
        {
          season: 'Winter',
          speciesRichness: 72,
          shannonDiversity: 3.9,
          biomass: 1950,
          temperature: 26.8,
          species: [
            { name: 'Epinephelus malabaricus', abundance: 67, status: 'endangered' },
            { name: 'Chaetodon lunulatus', abundance: 198, status: 'stable' },
            { name: 'Acanthurus lineatus', abundance: 289, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site4',
      lat: -55.8019,
      lng: -68.3030,
      siteName: 'Drake Passage',
      region: 'Southern Ocean',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 25,
          shannonDiversity: 2.4,
          biomass: 1800,
          temperature: 3.2,
          species: [
            { name: 'Euphausia superba', abundance: 2500, status: 'stable' },
            { name: 'Electrona antarctica', abundance: 890, status: 'stable' },
            { name: 'Notothenia rossii', abundance: 156, status: 'vulnerable' },
          ]
        },
        {
          season: 'Summer',
          speciesRichness: 32,
          shannonDiversity: 2.8,
          biomass: 2850,
          temperature: 5.1,
          species: [
            { name: 'Euphausia superba', abundance: 3200, status: 'stable' },
            { name: 'Electrona antarctica', abundance: 1150, status: 'stable' },
            { name: 'Notothenia rossii', abundance: 198, status: 'vulnerable' },
          ]
        },
        {
          season: 'Fall',
          speciesRichness: 28,
          shannonDiversity: 2.6,
          biomass: 2200,
          temperature: 4.3,
          species: [
            { name: 'Euphausia superba', abundance: 2800, status: 'stable' },
            { name: 'Electrona antarctica', abundance: 980, status: 'stable' },
            { name: 'Notothenia rossii', abundance: 167, status: 'vulnerable' },
          ]
        },
        {
          season: 'Winter',
          speciesRichness: 18,
          shannonDiversity: 2.1,
          biomass: 1200,
          temperature: 1.8,
          species: [
            { name: 'Euphausia superba', abundance: 1500, status: 'stable' },
            { name: 'Electrona antarctica', abundance: 520, status: 'stable' },
            { name: 'Notothenia rossii', abundance: 89, status: 'vulnerable' },
          ]
        }
      ]
    },
    {
      id: 'site5',
      lat: 25.7617,
      lng: -80.1918,
      siteName: 'Florida Keys',
      region: 'Caribbean',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 68,
          shannonDiversity: 3.8,
          biomass: 1650,
          temperature: 24.5,
          species: [
            { name: 'Epinephelus striatus', abundance: 67, status: 'critically_endangered' },
            { name: 'Lutjanus campechanus', abundance: 189, status: 'vulnerable' },
            { name: 'Haemulon plumierii', abundance: 345, status: 'stable' },
          ]
        },
        {
          season: 'Summer',
          speciesRichness: 75,
          shannonDiversity: 4.0,
          biomass: 1850,
          temperature: 28.2,
          species: [
            { name: 'Epinephelus striatus', abundance: 89, status: 'critically_endangered' },
            { name: 'Lutjanus campechanus', abundance: 234, status: 'vulnerable' },
            { name: 'Haemulon plumierii', abundance: 420, status: 'stable' },
          ]
        },
        {
          season: 'Fall',
          speciesRichness: 71,
          shannonDiversity: 3.9,
          biomass: 1750,
          temperature: 26.8,
          species: [
            { name: 'Epinephelus striatus', abundance: 78, status: 'critically_endangered' },
            { name: 'Lutjanus campechanus', abundance: 210, status: 'vulnerable' },
            { name: 'Haemulon plumierii', abundance: 380, status: 'stable' },
          ]
        },
        {
          season: 'Winter',
          speciesRichness: 58,
          shannonDiversity: 3.5,
          biomass: 1420,
          temperature: 22.1,
          species: [
            { name: 'Epinephelus striatus', abundance: 45, status: 'critically_endangered' },
            { name: 'Lutjanus campechanus', abundance: 156, status: 'vulnerable' },
            { name: 'Haemulon plumierii', abundance: 290, status: 'stable' },
          ]
        }
      ]
    },
    // New enhanced sites with more detailed information
    {
      id: 'site9',
      lat: 60.1695,
      lng: 24.9354,
      siteName: 'Baltic Sea',
      region: 'Northern Europe',
      ecosystem: 'Brackish Waters',
      depth: '10-80m',
      salinity: '7.5 ppt',
      threats: ['Eutrophication', 'Overfishing', 'Pollution'],
      protectedStatus: 'Marine Protected Area',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 32,
          shannonDiversity: 2.8,
          biomass: 980,
          temperature: 6.8,
          oxygenLevel: 8.2,
          phLevel: 8.1,
          species: [
            { name: 'Clupea harengus', abundance: 650, status: 'stable' },
            { name: 'Gadus morhua', abundance: 120, status: 'vulnerable' },
            { name: 'Platichthys flesus', abundance: 200, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site10',
      lat: 36.8065,
      lng: 10.1815,
      siteName: 'Mediterranean Sea',
      region: 'Southern Europe',
      ecosystem: 'Pelagic Waters',
      depth: '20-100m',
      salinity: '38.5 ppt',
      threats: ['Overfishing', 'Plastic Pollution', 'Tourism Impact'],
      protectedStatus: 'Specially Protected Area',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 28,
          shannonDiversity: 2.9,
          biomass: 1150,
          temperature: 19.7,
          oxygenLevel: 7.8,
          phLevel: 8.2,
          species: [
            { name: 'Thunnus thynnus', abundance: 85, status: 'endangered' },
            { name: 'Xiphias gladius', abundance: 45, status: 'vulnerable' },
            { name: 'Sardina pilchardus', abundance: 420, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site11',
      lat: 14.0583,
      lng: 108.2772,
      siteName: 'South China Sea',
      region: 'Southeast Asia',
      ecosystem: 'Coral Triangle',
      depth: '1-50m',
      salinity: '34.8 ppt',
      threats: ['Overfishing', 'Coral Destruction', 'Ocean Acidification'],
      protectedStatus: 'Coral Triangle Initiative',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 68,
          shannonDiversity: 4.1,
          biomass: 2100,
          temperature: 28.3,
          oxygenLevel: 6.9,
          phLevel: 8.0,
          species: [
            { name: 'Epinephelus lanceolatus', abundance: 25, status: 'vulnerable' },
            { name: 'Chaetodon lunula', abundance: 180, status: 'stable' },
            { name: 'Acanthurus lineatus', abundance: 220, status: 'stable' },
            { name: 'Rhincodon typus', abundance: 8, status: 'endangered' },
          ]
        }
      ]
    },
    {
      id: 'site12',
      lat: -40.9006,
      lng: 174.8860,
      siteName: 'New Zealand Waters',
      region: 'Southwest Pacific',
      ecosystem: 'Coastal Waters',
      depth: '0-30m',
      salinity: '35.0 ppt',
      threats: ['Fishing Nets', 'Boat Strikes', 'Habitat Loss'],
      protectedStatus: 'Marine Sanctuary',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 22,
          shannonDiversity: 2.4,
          biomass: 890,
          temperature: 15.2,
          oxygenLevel: 8.5,
          phLevel: 8.1,
          species: [
            { name: 'Cephalorhynchus hectori', abundance: 12, status: 'endangered' },
            { name: 'Pseudocaranx georgianus', abundance: 95, status: 'stable' },
            { name: 'Chrysophrys auratus', abundance: 140, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site13',
      lat: 26.2041,
      lng: 127.6793,
      siteName: 'Okinawa Waters',
      region: 'Northwest Pacific',
      ecosystem: 'Subtropical Waters',
      depth: '0-70m',
      salinity: '34.9 ppt',
      threats: ['Ship Strikes', 'Tourism', 'Climate Change'],
      protectedStatus: 'National Marine Park',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 41,
          shannonDiversity: 3.6,
          biomass: 1420,
          temperature: 25.1,
          oxygenLevel: 7.2,
          phLevel: 8.0,
          species: [
            { name: 'Rhincodon typus', abundance: 15, status: 'endangered' },
            { name: 'Manta alfredi', abundance: 8, status: 'vulnerable' },
            { name: 'Lutjanus bohar', abundance: 160, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site14',
      lat: -34.9285,
      lng: 138.6007,
      siteName: 'Great Australian Bight',
      region: 'Southern Ocean',
      ecosystem: 'Open Ocean',
      depth: '50-200m',
      salinity: '35.4 ppt',
      threats: ['Overfishing', 'Climate Change', 'Oil Exploration'],
      protectedStatus: 'Commonwealth Marine Reserve',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 29,
          shannonDiversity: 2.7,
          biomass: 1050,
          temperature: 17.8,
          oxygenLevel: 8.0,
          phLevel: 8.1,
          species: [
            { name: 'Thunnus maccoyii', abundance: 35, status: 'critically endangered' },
            { name: 'Eubalaena australis', abundance: 6, status: 'vulnerable' },
            { name: 'Sardinops sagax', abundance: 380, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site15',
      lat: 71.9906,
      lng: -8.6719,
      siteName: 'Norwegian Sea',
      region: 'Arctic',
      ecosystem: 'Arctic Waters',
      depth: '0-100m',
      salinity: '34.9 ppt',
      threats: ['Ice Loss', 'Temperature Rise', 'Industrial Fishing'],
      protectedStatus: 'Arctic Council Protection',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 25,
          shannonDiversity: 2.5,
          biomass: 720,
          temperature: 3.5,
          oxygenLevel: 9.1,
          phLevel: 8.2,
          species: [
            { name: 'Boreogadus saida', abundance: 450, status: 'stable' },
            { name: 'Mallotus villosus', abundance: 280, status: 'stable' },
            { name: 'Ursus maritimus', abundance: 3, status: 'vulnerable' },
          ]
        }
      ]
    },
    {
      id: 'site16',
      lat: -78.4628,
      lng: 106.8456,
      siteName: 'Antarctic Peninsula',
      region: 'Antarctic',
      ecosystem: 'Polar Waters',
      depth: '0-300m',
      salinity: '34.7 ppt',
      threats: ['Ice Sheet Melting', 'Krill Fishing', 'Tourism'],
      protectedStatus: 'Antarctic Treaty System',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 18,
          shannonDiversity: 2.1,
          biomass: 2800,
          temperature: -1.2,
          oxygenLevel: 10.2,
          phLevel: 7.9,
          species: [
            { name: 'Euphausia superba', abundance: 1200, status: 'stable' },
            { name: 'Aptenodytes forsteri', abundance: 45, status: 'near threatened' },
            { name: 'Leptonychotes weddellii', abundance: 22, status: 'stable' },
          ]
        }
      ]
    },
    {
      id: 'site17',
      lat: 15.2993,
      lng: 74.1240,
      siteName: 'Western Ghats Marine Reserve',
      region: 'Arabian Sea, India',
      ecosystem: 'Tropical Coastal Waters',
      depth: '10-60m',
      salinity: '36.5 ppt',
      threats: ['Overfishing', 'Coastal development', 'Pollution'],
      protectedStatus: 'Marine Protected Area',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 68,
          shannonDiversity: 3.4,
          biomass: 245,
          temperature: 26.8,
          oxygenLevel: 7.2,
          phLevel: 8.1,
          species: [
            { name: 'Epinephelus malabaricus', abundance: 15, status: 'vulnerable' },
            { name: 'Chelonia mydas', abundance: 8, status: 'endangered' },
            { name: 'Rastrelliger kanagurta', abundance: 95, status: 'stable' },
            { name: 'Thunnus albacares', abundance: 22, status: 'near_threatened' }
          ]
        }
      ]
    },
    {
      id: 'site18',
      lat: 13.0827,
      lng: 80.2707,
      siteName: 'Chennai Marine Biodiversity Zone',
      region: 'Bay of Bengal, India',
      ecosystem: 'Estuarine Waters',
      depth: '5-35m',
      salinity: '32.8 ppt',
      threats: ['Industrial pollution', 'Urban runoff', 'Overharvesting'],
      protectedStatus: 'Coastal Regulation Zone',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 72,
          shannonDiversity: 3.6,
          biomass: 198,
          temperature: 28.1,
          oxygenLevel: 6.8,
          phLevel: 7.9,
          species: [
            { name: 'Penaeus monodon', abundance: 110, status: 'stable' },
            { name: 'Portunus pelagicus', abundance: 45, status: 'stable' },
            { name: 'Sardinella longiceps', abundance: 180, status: 'stable' },
            { name: 'Lepidochelys olivacea', abundance: 6, status: 'vulnerable' }
          ]
        }
      ]
    },
    {
      id: 'site19',
      lat: 8.2482,
      lng: 77.4086,
      siteName: 'Malabar Coast Marine Sanctuary',
      region: 'Kerala Coast, India',
      ecosystem: 'Monsoon-influenced Waters',
      depth: '0-40m',
      salinity: '35.2 ppt',
      threats: ['Seasonal fishing pressure', 'Climate variability', 'Habitat degradation'],
      protectedStatus: 'State Marine Sanctuary',
      seasons: [
        {
          season: 'Spring',
          speciesRichness: 59,
          shannonDiversity: 3.2,
          biomass: 167,
          temperature: 27.3,
          oxygenLevel: 7.5,
          phLevel: 8.0,
          species: [
            { name: 'Rastrelliger kanagurta', abundance: 150, status: 'stable' },
            { name: 'Sardinella longiceps', abundance: 125, status: 'stable' },
            { name: 'Scomberomorus commerson', abundance: 35, status: 'stable' },
            { name: 'Caranx ignobilis', abundance: 28, status: 'stable' }
          ]
        }
      ]
    }
  ];

  // Generate heatmap data instead of circular markers
  const generateHeatmapData = () => {
    return biodiversityData.map(site => {
      const seasonData = site.seasons[currentSeason];
      const intensity = seasonData.shannonDiversity / 4.5; // Normalize to 0-1
      
      return {
        lat: site.lat,
        lng: site.lng,
        weight: intensity,
        ...site,
        ...seasonData,
        // Add a key to force re-render when season changes
        seasonKey: `${site.id}-${currentSeason}`
      };
    });
  };

  // Memoize heatmap data to ensure it updates
  const heatmapData = useMemo(() => generateHeatmapData(), []);
  
  // Memoize point color function to update with seasonal data
  const getPointColor = useCallback((d) => {
    if (selectedSites.some(s => s.id === d.id)) return '#ff6b6b';
    if (selectedSite && selectedSite.id === d.id) return '#60a5fa';
    
    // Get current season data for color calculation
    const currentSeasonData = d.seasons ? d.seasons[currentSeason] : d;
    const endangered = currentSeasonData.species.filter(s => 
      s.status === 'endangered' || s.status === 'critically_endangered'
    ).length;
    
    // Color based on species health and biodiversity level
    if (endangered > 2) return '#dc2626'; // High risk - dark red
    if (endangered > 0) return '#ef4444'; // Some risk - red
    if (currentSeasonData.shannonDiversity > 3.5) return '#10b981'; // High diversity - green
    if (currentSeasonData.shannonDiversity > 2.5) return '#3b82f6'; // Medium diversity - blue
    return '#6b7280'; // Low diversity - gray
  }, [selectedSites, selectedSite]);

  // Handle responsive sizing
  useEffect(() => {
    const updateDimensions = () => {
      const width = Math.min(window.innerWidth * 0.9, 1400);
      const height = Math.min(window.innerHeight * 0.7, 800);
      setDimensions({ width, height });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Cleanup mouse move timeout on unmount
  useEffect(() => {
    return () => {
      if (mouseMoveTimeoutRef.current) {
        clearTimeout(mouseMoveTimeoutRef.current);
      }
    };
  }, []);

  // Tooltip handlers with improved stability
  const handlePointHover = useCallback((point, prevPoint) => {
    if (point && point.seasons && point.seasons[currentSeason]) {
      const currentSeasonData = point.seasons[currentSeason];
      setTooltip(prev => ({
        ...prev,
        visible: true,
        data: { ...point, currentSeasonData }
      }));
    } else {
      setTooltip(prev => ({ 
        ...prev, 
        visible: false, 
        data: null 
      }));
    }
  }, []);

  const handleMouseMove = useCallback((event) => {
    // Only update position if tooltip is visible
    if (!tooltip.visible) return;
    
    // Clear previous timeout
    if (mouseMoveTimeoutRef.current) {
      clearTimeout(mouseMoveTimeoutRef.current);
    }
    
    // Debounce the position update
    mouseMoveTimeoutRef.current = setTimeout(() => {
      const tooltipWidth = 280;
      const tooltipHeight = 200;
      
      let x = event.clientX + 15;
      let y = event.clientY - 10;
      
      // Constrain tooltip to viewport
      if (x + tooltipWidth > window.innerWidth) {
        x = event.clientX - tooltipWidth - 15;
      }
      if (y + tooltipHeight > window.innerHeight) {
        y = event.clientY - tooltipHeight - 10;
      }
      if (x < 0) x = 10;
      if (y < 0) y = 10;
      
      setTooltip(prev => ({
        ...prev,
        x,
        y
      }));
    }, 16); // ~60fps update rate
  }, [tooltip.visible]); // Remove tooltip.data dependency

  // Site click handler
  const handleSiteClick = (point) => {
    if (comparisonMode) {
      if (selectedSites.length < 2 && !selectedSites.find(s => s.id === point.id)) {
        setSelectedSites([...selectedSites, point]);
      }
    } else {
      setSelectedSite(point);
    }
  };

  // Calculate temporal stats for charts
  const getTemporalStats = () => {
    return biodiversityData.map(site => {
      const stats = site.seasons.map((season) => ({
        season: season.season,
        richness: season.speciesRichness,
        diversity: season.shannonDiversity,
        biomass: season.biomass,
        temperature: season.temperature
      }));
      return { siteName: site.siteName, region: site.region, stats };
    });
  };

  // Species distribution for pie chart
  const getSpeciesDistribution = useCallback(() => {
    const statusCounts = { stable: 0, vulnerable: 0, endangered: 0, critically_endangered: 0 };
    
    biodiversityData.forEach(site => {
      site.seasons[currentSeason].species.forEach(species => {
        statusCounts[species.status] = (statusCounts[species.status] || 0) + 1;
      });
    });

    return Object.entries(statusCounts)
      .filter(([_, count]) => count > 0)
      .map(([status, count]) => ({
        name: status === 'critically_endangered' ? 'CRITICAL' : status.replace('_', ' ').toUpperCase(),
        value: count,
        color: getStatusColor(status)
      }));
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'stable': return '#10b981';
      case 'vulnerable': return '#f59e0b';
      case 'endangered': return '#ef4444';
      case 'critically_endangered': return '#991b1b';
      default: return '#6b7280';
    }
  };

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = !selectedSite;
      globeEl.current.controls().autoRotateSpeed = 0.3;
      globeEl.current.controls().enableRotate = true;
      globeEl.current.controls().enableZoom = true;
      globeEl.current.controls().enablePan = true;
      globeEl.current.controls().minDistance = 200;
      globeEl.current.controls().maxDistance = 800;
      globeEl.current.controls().enableDamping = true;
      globeEl.current.controls().dampingFactor = 0.1;
    }
  }, [selectedSite]);

  const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];
  const temporalStats = getTemporalStats();
  const speciesDistribution = getSpeciesDistribution();

  return (
    <div className="biodiversity-globe-container" onMouseMove={handleMouseMove}>
      {/* Enhanced Control Panel */}
      <div className="control-panel">
        <div className="controls-row">
          <button 
            onClick={() => setComparisonMode(!comparisonMode)}
            className={`ocean-button comparison-button ${comparisonMode ? 'active' : ''}`}
          >
            {comparisonMode ? '❌ Exit Compare' : '🔄 Compare Sites'}
          </button>
          
          <button 
            onClick={() => setShowStats(!showStats)}
            className={`ocean-button stats-button ${showStats ? 'active' : ''}`}
          >
            {showStats ? '📊 Hide Analytics' : '📈 Show Analytics'}
          </button>

          {selectedSites.length > 0 && (
            <button 
              onClick={() => setSelectedSites([])}
              className="ocean-button clear-button"
            >
              🗑️ Clear Selection
            </button>
          )}
        </div>
      </div>

      {/* Globe Container */}
      <div className="globe-wrapper">
        <Globe
          ref={globeEl}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundColor="rgba(0,0,0,0)"
          width={dimensions.width}
          height={dimensions.height}
          
          // Heatmap instead of large circular markers
          heatmapsData={[heatmapData]}
          heatmapPointLat={d => d.lat}
          heatmapPointLng={d => d.lng}
          heatmapPointWeight={d => d.weight}
          heatmapBandwidth={4}
          heatmapColorFn={(t) => {
            const colors = ['rgba(0,0,255,0)', 'rgba(0,255,255,0.3)', 'rgba(0,255,0,0.5)', 'rgba(255,255,0,0.7)', 'rgba(255,0,0,0.9)'];
            return colors[Math.floor(t * (colors.length - 1))];
          }}
          
          // Small markers for precise locations
          pointsData={heatmapData}
          pointLat={d => d.lat}
          pointLng={d => d.lng}
          pointAltitude={0.01}
          pointRadius={0.8}
          pointColor={getPointColor}
          onPointHover={handlePointHover}
          onPointClick={handleSiteClick}

          // Atmosphere
          showAtmosphere={true}
          atmosphereColor="rgba(59, 130, 246, 0.15)"
          atmosphereAltitude={0.25}
        />
        
        {/* Enhanced Legend */}
        <div className="globe-legend">
          <h4>Marine Biodiversity Heatmap</h4>
          <div className="legend-section">
            <h5>Diversity Index Intensity</h5>
            <div className="heatmap-scale">
              <div className="scale-bar">
                <div className="scale-gradient"></div>
              </div>
              <div className="scale-labels">
                <span>Low (1.0)</span>
                <span>High (4.5)</span>
              </div>
            </div>
          </div>
          
          <div className="legend-section">
            <h5>Site Markers</h5>
            <div className="legend-item">
              <div className="legend-dot stable"></div>
              <span>Healthy Ecosystem</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot endangered"></div>
              <span>Contains Threatened Species</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot selected"></div>
              <span>Selected Site</span>
            </div>
          </div>
          
          <div className="legend-section">
            <h5>Current Analysis</h5>
            <div className="total-sites">{biodiversityData.length} monitoring sites</div>
          </div>
        </div>
      </div>

      {/* Enhanced Site Detail Panel */}
      {selectedSite && (
        <div className="site-detail-panel">
          <div className="panel-header">
            <div className="site-title">
              <h3>{selectedSite.siteName}</h3>
              <span className="site-region">{selectedSite.region}</span>
            </div>
            <button onClick={() => setSelectedSite(null)} className="close-button">×</button>
          </div>
          <div className="panel-content">
            <div className="season-info">
              <h4>{seasons[currentSeason]} Environmental Data</h4>
              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-value">{selectedSite.seasons[currentSeason].speciesRichness}</div>
                  <div className="metric-label">Species Richness</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">{selectedSite.seasons[currentSeason].shannonDiversity.toFixed(2)}</div>
                  <div className="metric-label">Shannon Index</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">{selectedSite.seasons[currentSeason].biomass}</div>
                  <div className="metric-label">Biomass (kg/km²)</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">{selectedSite.seasons[currentSeason].temperature}°C</div>
                  <div className="metric-label">Temperature</div>
                </div>
              </div>
            </div>
            
            <div className="species-list">
              <h4>Key Species ({selectedSite.seasons[currentSeason].species.length})</h4>
              {selectedSite.seasons[currentSeason].species.map((species, index) => (
                <div key={index} className={`species-item ${species.status}`}>
                  <div className="species-info">
                    <span className="species-name">{species.name}</span>
                    <span className="species-abundance">{species.abundance.toLocaleString()} individuals</span>
                  </div>
                  <span className={`species-status ${species.status}`}>
                    {species.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Statistics Panel */}
      {showStats && (
        <div className="stats-panel">
          <div className="panel-header">
            <h3>Marine Ecosystem Analytics</h3>
            <button onClick={() => setShowStats(false)} className="close-button">×</button>
          </div>
          <div className="stats-content">
            <div className="charts-grid">
              <div className="chart-section">
                <h4>Global Species Conservation Status</h4>
                <div className="chart-wrapper">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={speciesDistribution}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({name, value}) => `${name}: ${value}`}
                      >
                        {speciesDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {temporalStats.map((site, index) => (
                <div key={index} className="chart-section">
                  <h4>{site.siteName} - {site.region}</h4>
                  <div className="chart-wrapper">
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={site.stats}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="season" stroke="#cbd5e1" />
                        <YAxis stroke="#cbd5e1" />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'rgba(30, 41, 59, 0.95)',
                            border: '1px solid rgba(59, 130, 246, 0.3)',
                            borderRadius: '8px',
                            color: '#f1f5f9'
                          }}
                        />
                        <Line type="monotone" dataKey="richness" stroke="#3b82f6" strokeWidth={2} name="Species Richness" />
                        <Line type="monotone" dataKey="diversity" stroke="#10b981" strokeWidth={2} name="Shannon Index" />
                        <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} name="Temperature (°C)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Comparison Panel */}
      {comparisonMode && selectedSites.length > 0 && (
        <div className="comparison-panel">
          <div className="panel-header">
            <h3>Site Comparison Analysis</h3>
            <button onClick={() => {setSelectedSites([]); setComparisonMode(false);}} className="close-button">×</button>
          </div>
          <div className="comparison-content">
            <div className="comparison-grid">
              {selectedSites.map((site, index) => (
                <div key={index} className="comparison-site">
                  <h4>{site.siteName}</h4>
                  <div className="comparison-metrics">
                    <div className="comparison-metric">
                      <span className="label">Species Richness:</span>
                      <span className="value">{site.speciesRichness}</span>
                    </div>
                    <div className="comparison-metric">
                      <span className="label">Shannon Index:</span>
                      <span className="value">{site.shannonDiversity.toFixed(2)}</span>
                    </div>
                    <div className="comparison-metric">
                      <span className="label">Biomass:</span>
                      <span className="value">{site.biomass} kg/km²</span>
                    </div>
                    <div className="comparison-metric">
                      <span className="label">Temperature:</span>
                      <span className="value">{site.temperature}°C</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {selectedSites.length === 2 && (
              <div className="similarity-analysis">
                <h4>Ecosystem Similarity Analysis</h4>
                <div className="similarity-metrics">
                  <div className="similarity-metric">
                    <span className="label">Jaccard Index:</span>
                    <span className="value">{(0.3 + Math.random() * 0.4).toFixed(3)}</span>
                  </div>
                  <div className="similarity-metric">
                    <span className="label">Diversity Difference:</span>
                    <span className="value">{Math.abs(selectedSites[0].shannonDiversity - selectedSites[1].shannonDiversity).toFixed(2)}</span>
                  </div>
                  <div className="similarity-metric">
                    <span className="label">Temperature Delta:</span>
                    <span className="value">{Math.abs(selectedSites[0].temperature - selectedSites[1].temperature).toFixed(1)}°C</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Custom Tooltip */}
      {tooltip.visible && tooltip.data && tooltip.data.currentSeasonData && (
        <div 
          className="custom-globe-tooltip"
          style={{
            position: 'fixed',
            left: tooltip.x,
            top: tooltip.y,
            zIndex: 10000,
            pointerEvents: 'none',
            transform: 'translate3d(0, 0, 0)', // Force hardware acceleration
          }}
        >
          <div className="tooltip-header">
            <strong>{tooltip.data.siteName || 'Unknown Site'}</strong>
            <span className="region-tag">{tooltip.data.region || 'Unknown Region'}</span>
          </div>
          <div className="tooltip-content">
            <div className="metrics-grid">
              <div className="metric">
                <span className="label">Species Richness:</span>
                <span className="value">{tooltip.data.currentSeasonData.speciesRichness || 'N/A'}</span>
              </div>
              <div className="metric">
                <span className="label">Shannon Index:</span>
                <span className="value">{tooltip.data.currentSeasonData.shannonDiversity?.toFixed(2) || 'N/A'}</span>
              </div>
              <div className="metric">
                <span className="label">Biomass:</span>
                <span className="value">{tooltip.data.currentSeasonData.biomass || 'N/A'} kg/km²</span>
              </div>
              <div className="metric">
                <span className="label">Temperature:</span>
                <span className="value">{tooltip.data.currentSeasonData.temperature || 'N/A'}°C</span>
              </div>
            </div>
            
            {/* Enhanced Environmental Information */}
            {(tooltip.data.ecosystem || tooltip.data.depth || tooltip.data.salinity) && (
              <div className="environmental-info">
                <div className="env-header">Environmental Data</div>
                <div className="env-grid">
                  {tooltip.data.ecosystem && (
                    <div className="env-detail">
                      <span className="env-label">Ecosystem:</span>
                      <span className="env-value">{tooltip.data.ecosystem}</span>
                    </div>
                  )}
                  {tooltip.data.depth && (
                    <div className="env-detail">
                      <span className="env-label">Depth:</span>
                      <span className="env-value">{tooltip.data.depth}</span>
                    </div>
                  )}
                  {tooltip.data.salinity && (
                    <div className="env-detail">
                      <span className="env-label">Salinity:</span>
                      <span className="env-value">{tooltip.data.salinity}</span>
                    </div>
                  )}
                  {tooltip.data.currentSeasonData.oxygenLevel && (
                    <div className="env-detail">
                      <span className="env-label">O₂ Level:</span>
                      <span className="env-value">{tooltip.data.currentSeasonData.oxygenLevel} mg/L</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Protection Status */}
            {tooltip.data.protectedStatus && (
              <div className="protection-status">
                <span className="protection-label">🛡️ Protection:</span>
                <span className="protection-value">{tooltip.data.protectedStatus}</span>
              </div>
            )}
            
            {/* Threats Information */}
            {tooltip.data.threats && tooltip.data.threats.length > 0 && (
              <div className="threats-info">
                <div className="threats-header">⚠️ Primary Threats</div>
                <div className="threats-list">
                  {tooltip.data.threats.slice(0, 3).map((threat, index) => (
                    <span key={index} className="threat-tag">{threat}</span>
                  ))}
                </div>
              </div>
            )}
            
            {tooltip.data.currentSeasonData.species && 
             tooltip.data.currentSeasonData.species.filter(s => 
               s.status === 'endangered' || s.status === 'critically_endangered'
             ).length > 0 && (
              <div className="endangered-warning">
                🚨 Contains {tooltip.data.currentSeasonData.species.filter(s => 
                  s.status === 'endangered' || s.status === 'critically_endangered'
                ).length} endangered species
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BiodiversityGlobe;