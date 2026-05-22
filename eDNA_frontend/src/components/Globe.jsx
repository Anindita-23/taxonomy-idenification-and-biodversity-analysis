import React, { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import './Globe.css';

const GlobeComponent = ({ onSiteClick }) => {
  const globeEl = useRef();
  const containerRef = useRef();
  const [hoverInfo, setHoverInfo] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 1200, height: 600 });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock eDNA cluster data with diversity-based colors matching legend
  const clusterData = [
    { 
      lat: 34.0522, lng: -118.2437, 
      species: 'Pacific Bluefin Tuna', 
      count: 15, diversity: 'low', color: '#60a5fa', 
      region: 'California Current', 
      depth: '0-50m', 
      temperature: '16.5°C', 
      salinity: '33.8 ppt',
      ecosystem: 'Upwelling Zone',
      threats: 'Overfishing, Climate Change',
      conservation: 'Near Threatened',
      name: 'California Current System',
      speciesFound: ['Thunnus thynnus', 'Scomber scombrus', 'Carcharodon carcharias', 'Tursiops truncatus', 'Loligo pealeii']
    },
    { 
      lat: 40.7128, lng: -74.0060, 
      species: 'Atlantic Cod', 
      count: 23, diversity: 'medium', color: '#34d399', 
      region: 'North Atlantic', 
      depth: '50-200m', 
      temperature: '8.2°C', 
      salinity: '35.1 ppt',
      ecosystem: 'Continental Shelf',
      threats: 'Overfishing, Ocean Acidification',
      conservation: 'Vulnerable',
      name: 'North Atlantic Shelf',
      speciesFound: ['Gadus morhua', 'Pollachius virens', 'Salmo salar', 'Balaenoptera musculus', 'Euphausia superba']
    },
    { 
      lat: -33.8688, lng: 151.2093, 
      species: 'Great White Shark', 
      count: 8, diversity: 'low', color: '#60a5fa', 
      region: 'Australian Waters', 
      depth: '0-100m', 
      temperature: '18.9°C', 
      salinity: '35.5 ppt',
      ecosystem: 'Coastal Waters',
      threats: 'Habitat Loss, Pollution',
      conservation: 'Vulnerable',
      name: 'Australian Continental Shelf',
      speciesFound: ['Carcharodon carcharias', 'Thunnus albacares', 'Tursiops aduncus', 'Macrocystis pyrifera', 'Acropora millepora']
    },
    {
      lat: 55.7558, lng: 37.6173, 
      species: 'Arctic Plankton', 
      count: 12, diversity: 'low', color: '#60a5fa', 
      region: 'Arctic Ocean', 
      depth: '0-30m', 
      temperature: '-1.8°C', 
      salinity: '32.4 ppt',
      ecosystem: 'Polar Waters',
      threats: 'Ice Melting, Warming',
      conservation: 'Stable',
      name: 'Arctic Ocean Basin',
      speciesFound: ['Thalassiosira pseudonana', 'Skeletonema costatum', 'Leptonychotes weddellii', 'Orcinus orca']
    },
    { 
      lat: -25.2744, lng: 133.7751, 
      species: 'Coral Microbiome', 
      count: 19, diversity: 'medium', color: '#34d399', 
      region: 'Great Barrier Reef', 
      depth: '1-30m', 
      temperature: '26.8°C', 
      salinity: '35.0 ppt',
      ecosystem: 'Coral Reef',
      threats: 'Bleaching, Pollution',
      conservation: 'Critically Endangered',
      name: 'Great Barrier Reef Marine Park',
      speciesFound: ['Acropora cervicornis', 'Acropora palmata', 'Octopus vulgaris', 'Carcharhinus amblyrhynchos', 'Alexandrium minutum']
    },
    { 
      lat: 64.2008, lng: -149.4937, 
      species: 'Salmon Species', 
      count: 31, diversity: 'high', color: '#f87171', 
      region: 'Alaska', 
      depth: '0-20m', 
      temperature: '12.4°C', 
      salinity: '31.2 ppt',
      ecosystem: 'Coastal Estuary',
      threats: 'Dam Construction, Warming',
      conservation: 'Stable',
      name: 'Alaskan Coastal Waters',
      speciesFound: ['Oncorhynchus tshawytscha', 'Oncorhynchus kisutch', 'Oncorhynchus mykiss', 'Mirounga angustirostris', 'Laminaria hyperborea']
    },
    { 
      lat: -54.8019, lng: -68.3030, 
      species: 'Krill Populations', 
      count: 27, diversity: 'high', color: '#f87171', 
      region: 'Southern Ocean', 
      depth: '0-200m', 
      temperature: '2.1°C', 
      salinity: '34.7 ppt',
      ecosystem: 'Antarctic Waters',
      threats: 'Warming, Ice Loss',
      conservation: 'Stable',
      name: 'Antarctic Circumpolar Current',
      speciesFound: ['Euphausia superba', 'Balaenoptera musculus', 'Physeter macrocephalus', 'Leptonychotes weddellii', 'Prochlorococcus marinus']
    },
    { 
      lat: 25.7617, lng: -80.1918, 
      species: 'Dolphin eDNA', 
      count: 14, diversity: 'low', color: '#60a5fa', 
      region: 'Florida Keys', 
      depth: '5-40m', 
      temperature: '24.5°C', 
      salinity: '36.2 ppt',
      ecosystem: 'Tropical Waters',
      threats: 'Boat Traffic, Pollution',
      conservation: 'Vulnerable',
      name: 'Florida Keys Marine Sanctuary',
      speciesFound: ['Tursiops truncatus', 'Delphinus delphis', 'Galeocerdo cuvier', 'Caranx hippos', 'Gracilaria verrucosa']
    },
    {
      lat: 60.1695, lng: 24.9354,
      species: 'Baltic Herring',
      count: 22, diversity: 'medium', color: '#34d399',
      region: 'Baltic Sea',
      depth: '10-80m',
      temperature: '6.8°C',
      salinity: '7.5 ppt',
      ecosystem: 'Brackish Waters',
      threats: 'Eutrophication, Overfishing',
      conservation: 'Stable',
      name: 'Baltic Sea Basin',
      speciesFound: ['Salmo trutta', 'Gadus morhua', 'Vibrio cholerae', 'Synechococcus elongatus', 'Penaeus monodon']
    },
    {
      lat: 36.8065, lng: 10.1815,
      species: 'Mediterranean Tuna',
      count: 18, diversity: 'medium', color: '#34d399',
      region: 'Mediterranean Sea',
      depth: '20-100m',
      temperature: '19.7°C',
      salinity: '38.5 ppt',
      ecosystem: 'Pelagic Waters',
      threats: 'Overfishing, Plastic Pollution',
      conservation: 'Endangered',
      name: 'Mediterranean Basin',
      speciesFound: ['Thunnus thynnus', 'Delphinus delphis', 'Octopus vulgaris', 'Loligo vulgaris', 'Karenia brevis']
    },
    {
      lat: 14.0583, lng: 108.2772,
      species: 'Coral Triangle Fish',
      count: 35, diversity: 'high', color: '#f87171',
      region: 'South China Sea',
      depth: '1-50m',
      temperature: '28.3°C',
      salinity: '34.8 ppt',
      ecosystem: 'Coral Triangle',
      threats: 'Overfishing, Coral Destruction',
      conservation: 'Threatened',
      name: 'Coral Triangle Biodiversity Hotspot',
      speciesFound: ['Acropora millepora', 'Carcharhinus leucas', 'Katsuwonus pelamis', 'Megaptera novaeangliae', 'Alexandrium tamarense']
    },
    {
      lat: -40.9006, lng: 174.8860,
      species: 'Hector\'s Dolphin',
      count: 9, diversity: 'low', color: '#60a5fa',
      region: 'New Zealand Waters',
      depth: '0-30m',
      temperature: '15.2°C',
      salinity: '35.0 ppt',
      ecosystem: 'Coastal Waters',
      threats: 'Fishing Nets, Boat Strikes',
      conservation: 'Endangered',
      name: 'New Zealand Coastal Zone',
      speciesFound: ['Delphinus delphis', 'Carcharodon carcharias', 'Pollachius pollachius', 'Laminaria digitata', 'Thalassiosira weissflogii']
    },
    {
      lat: 26.2041, lng: 127.6793,
      species: 'Whale Shark',
      count: 11, diversity: 'low', color: '#60a5fa',
      region: 'Okinawa Waters',
      depth: '0-70m',
      temperature: '25.1°C',
      salinity: '34.9 ppt',
      ecosystem: 'Subtropical Waters',
      threats: 'Ship Strikes, Tourism',
      conservation: 'Endangered',
      name: 'Okinawa Marine Sanctuary',
      speciesFound: ['Carcharhinus plumbeus', 'Thunnus obesus', 'Tursiops aduncus', 'Gracilaria salicornia', 'Euphausia pacifica']
    },
    {
      lat: -34.9285, lng: 138.6007,
      species: 'Southern Bluefin Tuna',
      count: 16, diversity: 'low', color: '#60a5fa',
      region: 'Great Australian Bight',
      depth: '50-200m',
      temperature: '17.8°C',
      salinity: '35.4 ppt',
      ecosystem: 'Open Ocean',
      threats: 'Overfishing, Climate Change',
      conservation: 'Critically Endangered',
      name: 'Great Australian Bight Marine Park',
      speciesFound: ['Thunnus obesus', 'Balaenoptera physalus', 'Mirounga leonina', 'Caranx ignobilis', 'Pseudomonas fluorescens']
    },
    {
      lat: 71.9906, lng: -8.6719,
      species: 'Polar Cod',
      count: 20, diversity: 'medium', color: '#34d399',
      region: 'Norwegian Sea',
      depth: '0-100m',
      temperature: '3.5°C',
      salinity: '34.9 ppt',
      ecosystem: 'Arctic Waters',
      threats: 'Ice Loss, Temperature Rise',
      conservation: 'Stable',
      name: 'Norwegian Arctic Waters',
      speciesFound: ['Gadus macrocephalus', 'Balaenoptera borealis', 'Orcinus orca', 'Vibrio harveyi', 'Synechococcus sp. PCC 7942']
    },
    {
      lat: 15.2993, lng: 74.1240,
      species: 'Malabar Grouper',
      count: 19, diversity: 'medium', color: '#34d399',
      region: 'Arabian Sea',
      depth: '10-60m',
      temperature: '26.8°C',
      salinity: '36.5 ppt',
      ecosystem: 'Tropical Coastal Waters',
      threats: 'Overfishing, Coastal Development',
      conservation: 'Vulnerable',
      name: 'Western Ghats Marine Reserve',
      speciesFound: ['Epinephelus malabaricus', 'Lutjanus argentimaculatus', 'Scarus ghobban', 'Chelonia mydas', 'Thalassoma lunare']
    },
    {
      lat: 13.0827, lng: 80.2707,
      species: 'Bengal Tiger Prawn',
      count: 26, diversity: 'high', color: '#f87171',
      region: 'Bay of Bengal',
      depth: '5-35m',
      temperature: '28.1°C',
      salinity: '32.8 ppt',
      ecosystem: 'Estuarine Waters',
      threats: 'Pollution, Overharvesting',
      conservation: 'Stable',
      name: 'Chennai Marine Biodiversity Zone',
      speciesFound: ['Penaeus monodon', 'Portunus pelagicus', 'Mugil cephalus', 'Rastrelliger kanagurta', 'Gracilaria edulis']
    },
    {
      lat: 8.2482, lng: 77.4086,
      species: 'Indian Mackerel',
      count: 22, diversity: 'medium', color: '#34d399',
      region: 'Kerala Coast',
      depth: '0-40m',
      temperature: '27.3°C',
      salinity: '35.2 ppt',
      ecosystem: 'Monsoon-influenced Waters',
      threats: 'Seasonal Fishing, Climate Change',
      conservation: 'Stable',
      name: 'Malabar Coast Marine Sanctuary',
      speciesFound: ['Rastrelliger kanagurta', 'Sardinella longiceps', 'Scomberomorus commerson', 'Caranx ignobilis', 'Hypnea musciformis']
    }
  ];

  // Search functionality
  const handleSearch = (query) => {
    setSearchQuery(query);
    
    if (query.length < 2) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    // Filter sites based on search query
    const filtered = clusterData.filter(site => 
      site.region.toLowerCase().includes(query.toLowerCase()) ||
      site.species.toLowerCase().includes(query.toLowerCase())
    );
    
    setSearchSuggestions(filtered.slice(0, 5)); // Limit to 5 suggestions
    setShowSuggestions(true);
  };

  const navigateToSite = (site) => {
    if (onSiteClick) {
      // Navigate to phylogenetic tree page
      onSiteClick({
        name: site.name || site.region,
        lat: site.lat,
        lng: site.lng,
        species: site.speciesFound || [],
        ecosystem: site.ecosystem,
        region: site.region,
        conservation: site.conservation,
        threats: site.threats
      });
    } else {
      // Fallback to just moving the globe
      if (globeEl.current) {
        globeEl.current.pointOfView({
          lat: site.lat,
          lng: site.lng,
          altitude: 2
        }, 2000);
      }
    }
    
    // Clear search
    setSearchQuery(site.region);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchSuggestions([]);
    setShowSuggestions(false);
  };

  // Handle responsive sizing
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const container = containerRef.current;
        const containerWidth = container.offsetWidth;
        const maxWidth = Math.min(containerWidth * 0.95, 1400);
        const height = Math.min(maxWidth * 0.6, 700);
        
        setDimensions({
          width: maxWidth,
          height: height
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      // Enable controls for user interaction
      globeEl.current.controls().enableRotate = true;
      globeEl.current.controls().enableZoom = true;
      globeEl.current.controls().enablePan = true;
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.4;
      globeEl.current.controls().minDistance = 200;
      globeEl.current.controls().maxDistance = 800;
      globeEl.current.controls().enableDamping = true;
      globeEl.current.controls().dampingFactor = 0.1;
      
      // Set initial view
      globeEl.current.pointOfView({ lat: 20, lng: 0, altitude: 2.5 });
    }
  }, []);

  // Enhanced tooltip positioning
  const handlePointHover = (point, prevPoint) => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = !point;
    }
    
    if (point && globeEl.current) {
      // Get the globe element's bounding rectangle
      const globeRect = globeEl.current.renderer().domElement.getBoundingClientRect();
      
      // Try to get 3D position and convert to screen coordinates
      try {
        const coords = globeEl.current.getCoords(point.lat, point.lng, 0.02);
        if (coords) {
          const screenCoords = globeEl.current.toScreenCoords(coords.x, coords.y, coords.z);
          if (screenCoords) {
            setTooltipPosition({
              x: screenCoords.x + globeRect.left,
              y: screenCoords.y + globeRect.top - 50 // Position above the marker
            });
          } else {
            // Fallback to center of globe
            setTooltipPosition({
              x: globeRect.left + globeRect.width / 2,
              y: globeRect.top + globeRect.height / 2 - 50
            });
          }
        } else {
          // Fallback to center of globe
          setTooltipPosition({
            x: globeRect.left + globeRect.width / 2,
            y: globeRect.top + globeRect.height / 2 - 50
          });
        }
      } catch (error) {
        // Fallback positioning if methods fail
        const globeRect = globeEl.current.renderer().domElement.getBoundingClientRect();
        setTooltipPosition({
          x: globeRect.left + globeRect.width / 2,
          y: globeRect.top + globeRect.height / 2 - 50
        });
      }
    }
    
    setHoverInfo(point);
  };

  return (
    <div className="globe-container" ref={containerRef}>
      {/* Search Bar */}
      <div className="globe-search-container">
        <div className="search-wrapper">
          <input
            type="text"
            className="globe-search-input"
            placeholder="Search eDNA sites (e.g., Pacific Coast, Great Barrier Reef...)"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => searchSuggestions.length > 0 && setShowSuggestions(true)}
          />
          {searchQuery && (
            <button 
              className="globe-search-clear" 
              onClick={clearSearch}
              title="Clear search"
            >
              ✕
            </button>
          )}
          {showSuggestions && searchSuggestions.length > 0 && (
            <div className="globe-search-suggestions">
              {searchSuggestions.map((site, index) => (
                <div 
                  key={index}
                  className="globe-search-suggestion"
                  onClick={() => navigateToSite(site)}
                >
                  <div className="suggestion-region">{site.region}</div>
                  <div className="suggestion-species">{site.species} ({site.count} detected)</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="globe-wrapper">
        <Globe
          ref={globeEl}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundColor="rgba(0,0,0,0)"
          width={dimensions.width}
          height={dimensions.height}
          pointsData={clusterData}
          pointAltitude={0.015}
          pointRadius={1.8}
          pointColor={d => d.color}
          pointResolution={12}
          pointsMerge={false}
          pointLabel={() => ''} // Disable default tooltip
          onPointHover={handlePointHover}
          atmosphereColor="rgba(59, 130, 246, 0.15)"
          atmosphereAltitude={0.25}
          showAtmosphere={true}
        />
        {hoverInfo && (
          <div 
            className="custom-tooltip clickable-tooltip"
            style={{
              position: 'fixed',
              left: `${tooltipPosition.x}px`,
              top: `${tooltipPosition.y}px`,
              transform: 'translate(-50%, -100%)',
              pointerEvents: 'auto',
              zIndex: 999999,
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              opacity: hoverInfo ? 1 : 0,
              cursor: 'pointer'
            }}
            onClick={() => navigateToSite(hoverInfo)}
          >
            <div className="tooltip-content">
              <div className="tooltip-header">
                <div className="species-name">{hoverInfo.species}</div>
                <div className="region-badge">{hoverInfo.region}</div>
                <div className="click-indicator">Click for Tree View →</div>
              </div>
              <div className="tooltip-body">
                <div className="count-info">
                  <span className="count-number">{hoverInfo.count}</span>
                  <span className="count-label">species detected</span>
                </div>
                <div className="environmental-data">
                  <div className="env-item">
                    <span className="env-label">Depth:</span>
                    <span className="env-value">{hoverInfo.depth}</span>
                  </div>
                  <div className="env-item">
                    <span className="env-label">Temp:</span>
                    <span className="env-value">{hoverInfo.temperature}</span>
                  </div>
                  <div className="env-item">
                    <span className="env-label">Ecosystem:</span>
                    <span className="env-value">{hoverInfo.ecosystem}</span>
                  </div>
                </div>
                <div className="conservation-status">
                  <span className="status-label">Conservation:</span>
                  <span className={`status-value ${hoverInfo.conservation.toLowerCase().replace(' ', '-')}`}>
                    {hoverInfo.conservation}
                  </span>
                </div>
                <div className="coordinates">
                  {Math.abs(hoverInfo.lat).toFixed(2)}°{hoverInfo.lat >= 0 ? 'N' : 'S'}, {Math.abs(hoverInfo.lng).toFixed(2)}°{hoverInfo.lng >= 0 ? 'E' : 'W'}
                </div>
              </div>
              <div className="tooltip-arrow"></div>
            </div>
          </div>
        )}
      </div>
      <div className="globe-legend">
        <h4>eDNA Sample Locations</h4>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-dot high"></span>
            <span>High Diversity (25+)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot medium"></span>
            <span>Medium Diversity (15-25)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot low"></span>
            <span>Low Diversity (&lt;15)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobeComponent;