import React, { useState, useEffect } from 'react';
import './PhylogeneticTree.css';

// Comprehensive phylogenetic tree data structure
const phylogeneticData = {
  name: 'Life',
  type: 'root',
  children: [
    {
      name: 'Bacteria',
      type: 'domain',
      children: [
        {
          name: 'Proteobacteria',
          type: 'phylum',
          children: [
            {
              name: 'Gammaproteobacteria',
              type: 'class',
              children: [
                {
                  name: 'Vibrio',
                  type: 'genus',
                  species: ['Vibrio cholerae', 'Vibrio harveyi', 'Vibrio fischeri']
                },
                {
                  name: 'Pseudomonas',
                  type: 'genus',
                  species: ['Pseudomonas aeruginosa', 'Pseudomonas fluorescens']
                }
              ]
            }
          ]
        },
        {
          name: 'Cyanobacteria',
          type: 'phylum',
          children: [
            {
              name: 'Synechococcus',
              type: 'genus',
              species: ['Synechococcus elongatus', 'Synechococcus sp. PCC 7942']
            },
            {
              name: 'Prochlorococcus',
              type: 'genus',
              species: ['Prochlorococcus marinus']
            }
          ]
        }
      ]
    },
    {
      name: 'Eukaryota',
      type: 'domain',
      children: [
        {
          name: 'Animalia',
          type: 'kingdom',
          children: [
            {
              name: 'Chordata',
              type: 'phylum',
              children: [
                {
                  name: 'Mammalia',
                  type: 'class',
                  children: [
                    {
                      name: 'Cetacea',
                      type: 'order',
                      children: [
                        {
                          name: 'Balaenopteridae',
                          type: 'family',
                          children: [
                            {
                              name: 'Balaenoptera',
                              type: 'genus',
                              species: ['Balaenoptera musculus', 'Balaenoptera physalus', 'Balaenoptera borealis', 'Balaenoptera acutorostrata']
                            },
                            {
                              name: 'Megaptera',
                              type: 'genus',
                              species: ['Megaptera novaeangliae']
                            }
                          ]
                        },
                        {
                          name: 'Physeteridae',
                          type: 'family',
                          children: [
                            {
                              name: 'Physeter',
                              type: 'genus',
                              species: ['Physeter macrocephalus']
                            }
                          ]
                        },
                        {
                          name: 'Delphinidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Tursiops',
                              type: 'genus',
                              species: ['Tursiops truncatus', 'Tursiops aduncus']
                            },
                            {
                              name: 'Delphinus',
                              type: 'genus',
                              species: ['Delphinus delphis']
                            },
                            {
                              name: 'Orcinus',
                              type: 'genus',
                              species: ['Orcinus orca']
                            }
                          ]
                        }
                      ]
                    },
                    {
                      name: 'Carnivora',
                      type: 'order',
                      children: [
                        {
                          name: 'Pinnipedia',
                          type: 'suborder',
                          children: [
                            {
                              name: 'Phocidae',
                              type: 'family',
                              children: [
                                {
                                  name: 'Mirounga',
                                  type: 'genus',
                                  species: ['Mirounga leonina', 'Mirounga angustirostris']
                                },
                                {
                                  name: 'Leptonychotes',
                                  type: 'genus',
                                  species: ['Leptonychotes weddellii']
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  name: 'Actinopterygii',
                  type: 'class',
                  children: [
                    {
                      name: 'Perciformes',
                      type: 'order',
                      children: [
                        {
                          name: 'Scombridae',
                          type: 'family',
                          children: [
                            {
                              name: 'Thunnus',
                              type: 'genus',
                              species: ['Thunnus albacares', 'Thunnus obesus', 'Thunnus alalunga', 'Thunnus thynnus']
                            },
                            {
                              name: 'Katsuwonus',
                              type: 'genus',
                              species: ['Katsuwonus pelamis']
                            },
                            {
                              name: 'Scomber',
                              type: 'genus',
                              species: ['Scomber scombrus', 'Scomber japonicus']
                            }
                          ]
                        },
                        {
                          name: 'Carangidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Caranx',
                              type: 'genus',
                              species: ['Caranx hippos', 'Caranx ignobilis']
                            }
                          ]
                        }
                      ]
                    },
                    {
                      name: 'Gadiformes',
                      type: 'order',
                      children: [
                        {
                          name: 'Gadidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Gadus',
                              type: 'genus',
                              species: ['Gadus morhua', 'Gadus macrocephalus']
                            },
                            {
                              name: 'Pollachius',
                              type: 'genus',
                              species: ['Pollachius pollachius', 'Pollachius virens']
                            }
                          ]
                        }
                      ]
                    },
                    {
                      name: 'Salmoniformes',
                      type: 'order',
                      children: [
                        {
                          name: 'Salmonidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Salmo',
                              type: 'genus',
                              species: ['Salmo salar', 'Salmo trutta']
                            },
                            {
                              name: 'Oncorhynchus',
                              type: 'genus',
                              species: ['Oncorhynchus mykiss', 'Oncorhynchus tshawytscha', 'Oncorhynchus kisutch']
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  name: 'Chondrichthyes',
                  type: 'class',
                  children: [
                    {
                      name: 'Carcharhiniformes',
                      type: 'order',
                      children: [
                        {
                          name: 'Carcharhinidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Carcharhinus',
                              type: 'genus',
                              species: ['Carcharhinus leucas', 'Carcharhinus plumbeus', 'Carcharhinus amblyrhynchos']
                            },
                            {
                              name: 'Galeocerdo',
                              type: 'genus',
                              species: ['Galeocerdo cuvier']
                            }
                          ]
                        }
                      ]
                    },
                    {
                      name: 'Lamniformes',
                      type: 'order',
                      children: [
                        {
                          name: 'Lamnidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Carcharodon',
                              type: 'genus',
                              species: ['Carcharodon carcharias']
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              name: 'Cnidaria',
              type: 'phylum',
              children: [
                {
                  name: 'Anthozoa',
                  type: 'class',
                  children: [
                    {
                      name: 'Scleractinia',
                      type: 'order',
                      children: [
                        {
                          name: 'Acroporidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Acropora',
                              type: 'genus',
                              species: ['Acropora cervicornis', 'Acropora palmata', 'Acropora millepora']
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              name: 'Mollusca',
              type: 'phylum',
              children: [
                {
                  name: 'Cephalopoda',
                  type: 'class',
                  children: [
                    {
                      name: 'Octopoda',
                      type: 'order',
                      children: [
                        {
                          name: 'Octopodidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Octopus',
                              type: 'genus',
                              species: ['Octopus vulgaris', 'Octopus bimaculoides']
                            }
                          ]
                        }
                      ]
                    },
                    {
                      name: 'Teuthida',
                      type: 'order',
                      children: [
                        {
                          name: 'Loliginidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Loligo',
                              type: 'genus',
                              species: ['Loligo vulgaris', 'Loligo pealeii']
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              name: 'Arthropoda',
              type: 'phylum',
              children: [
                {
                  name: 'Crustacea',
                  type: 'class',
                  children: [
                    {
                      name: 'Euphausiacea',
                      type: 'order',
                      children: [
                        {
                          name: 'Euphausiidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Euphausia',
                              type: 'genus',
                              species: ['Euphausia superba', 'Euphausia pacifica']
                            }
                          ]
                        }
                      ]
                    },
                    {
                      name: 'Decapoda',
                      type: 'order',
                      children: [
                        {
                          name: 'Penaeidae',
                          type: 'family',
                          children: [
                            {
                              name: 'Penaeus',
                              type: 'genus',
                              species: ['Penaeus monodon', 'Penaeus vannamei']
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: 'Plantae',
          type: 'kingdom',
          children: [
            {
              name: 'Rhodophyta',
              type: 'phylum',
              children: [
                {
                  name: 'Florideophyceae',
                  type: 'class',
                  children: [
                    {
                      name: 'Gracilaria',
                      type: 'genus',
                      species: ['Gracilaria verrucosa', 'Gracilaria salicornia']
                    }
                  ]
                }
              ]
            },
            {
              name: 'Phaeophyta',
              type: 'phylum',
              children: [
                {
                  name: 'Phaeophyceae',
                  type: 'class',
                  children: [
                    {
                      name: 'Macrocystis',
                      type: 'genus',
                      species: ['Macrocystis pyrifera']
                    },
                    {
                      name: 'Laminaria',
                      type: 'genus',
                      species: ['Laminaria digitata', 'Laminaria hyperborea']
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: 'Protista',
          type: 'kingdom',
          children: [
            {
              name: 'Dinoflagellata',
              type: 'phylum',
              children: [
                {
                  name: 'Dinophyceae',
                  type: 'class',
                  children: [
                    {
                      name: 'Alexandrium',
                      type: 'genus',
                      species: ['Alexandrium minutum', 'Alexandrium tamarense']
                    },
                    {
                      name: 'Karenia',
                      type: 'genus',
                      species: ['Karenia brevis']
                    }
                  ]
                }
              ]
            },
            {
              name: 'Bacillariophyta',
              type: 'phylum',
              children: [
                {
                  name: 'Bacillariophyceae',
                  type: 'class',
                  children: [
                    {
                      name: 'Thalassiosira',
                      type: 'genus',
                      species: ['Thalassiosira pseudonana', 'Thalassiosira weissflogii']
                    },
                    {
                      name: 'Skeletonema',
                      type: 'genus',
                      species: ['Skeletonema costatum']
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const PhylogeneticTree = ({ siteData, onBack }) => {
  const [foundSpecies, setFoundSpecies] = useState([]);
  const [expandedNodes, setExpandedNodes] = useState(new Set(['Life', 'Eukaryota', 'Animalia', 'Chordata']));

  useEffect(() => {
    if (siteData && siteData.species) {
      setFoundSpecies(siteData.species);
    }
  }, [siteData]);

  const toggleNode = (nodeName) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeName)) {
      newExpanded.delete(nodeName);
    } else {
      newExpanded.add(nodeName);
    }
    setExpandedNodes(newExpanded);
  };

  const isSpeciesFound = (speciesName) => {
    return foundSpecies.includes(speciesName);
  };

  const hasFoundSpeciesInSubtree = (node) => {
    if (node.species) {
      return node.species.some(species => isSpeciesFound(species));
    }
    if (node.children) {
      return node.children.some(child => hasFoundSpeciesInSubtree(child));
    }
    return false;
  };

  const renderNode = (node, depth = 0) => {
    const hasFoundSpecies = hasFoundSpeciesInSubtree(node);
    const isExpanded = expandedNodes.has(node.name);
    const hasChildren = node.children && node.children.length > 0;
    const hasSpecies = node.species && node.species.length > 0;

    return (
      <div key={node.name} className="tree-node" style={{ marginLeft: `${depth * 24}px` }}>
        <div 
          className={`node-label ${node.type} ${hasFoundSpecies ? 'has-found-species' : ''}`}
          onClick={() => (hasChildren || hasSpecies) && toggleNode(node.name)}
        >
          {(hasChildren || hasSpecies) && (
            <span className={`toggle-icon ${isExpanded ? 'expanded' : 'collapsed'}`}>
              {isExpanded ? '▼' : '▶'}
            </span>
          )}
          <span className="node-name">{node.name}</span>
          <span className="node-type">({node.type})</span>
          {hasFoundSpecies && <span className="found-indicator">●</span>}
        </div>

        {isExpanded && hasChildren && (
          <div className="children">
            {node.children.map(child => renderNode(child, depth + 1))}
          </div>
        )}

        {isExpanded && hasSpecies && (
          <div className="species-list" style={{ marginLeft: `${(depth + 1) * 24}px` }}>
            {node.species.map(species => (
              <div 
                key={species} 
                className={`species-item ${isSpeciesFound(species) ? 'found-species' : 'not-found-species'}`}
              >
                <span className="species-name">{species}</span>
                {isSpeciesFound(species) && <span className="species-found-icon">✓</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="phylogenetic-tree-container">
      <div className="tree-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Globe
        </button>
        <div className="site-info">
          <h1>Phylogenetic Tree</h1>
          {siteData && (
            <div className="site-details">
              <h2>{siteData.name}</h2>
              <p className="site-location">{siteData.lat}°N, {siteData.lng}°W</p>
              <p className="species-count">
                {foundSpecies.length} species found at this site
              </p>
            </div>
          )}
        </div>
        <div className="legend">
          <div className="legend-item">
            <span className="found-species-example">●</span>
            <span>Species found at site</span>
          </div>
          <div className="legend-item">
            <span className="not-found-species-example">○</span>
            <span>Other species</span>
          </div>
        </div>
      </div>

      <div className="tree-content">
        {renderNode(phylogeneticData)}
      </div>

      <div className="tree-stats">
        <div className="stat-item">
          <strong>Total Branches:</strong> {expandedNodes.size}
        </div>
        <div className="stat-item">
          <strong>Species at Site:</strong> {foundSpecies.length}
        </div>
        <div className="stat-item">
          <strong>Site:</strong> {siteData?.name || 'Unknown'}
        </div>
      </div>
    </div>
  );
};

export default PhylogeneticTree;