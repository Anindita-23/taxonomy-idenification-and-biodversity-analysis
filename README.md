# eDNA Deep-Sea Biodiversity Analysis

This project analyzes environmental DNA (eDNA) from deep-sea water and sediment samples.  
It uses AI-based embeddings and vector search to identify, classify, and discover marine species efficiently.

---

## Overview

Traditional methods like BLAST NCBI are accurate but slow and limited to known species.  
This project combines two pipelines to improve both speed and accuracy:

- **Pipeline A – Fast Retrieval:** Converts DNA sequences into k-mer embeddings and searches using FAISS.  
- **Pipeline B – Deep Classification:** Uses DNABERT-2, a transformer model for DNA, to classify sequences and detect possible new species.

---

## How It Works

1. **Preprocessing:** Cleans and filters raw FASTA/FASTQ files.  
2. **Embedding Generation:** Creates k-mer and transformer-based embeddings.  
3. **Search & Classification:** Finds matches and predicts species.  
4. **Visualization:** Produces summaries, similarity reports, and species insights.

---

## Tech Stack

Language - Python
Deep Learning - PyTorch, Transformers (DNABERT)
Similarity Search Algm - FAISS 
Data Handling - NumPy, Pandas, Biopython
Databases - MySQL, MongoDB
Front-End - React, Tailwind CSS, Plotly, D3.js
Hardware - GPU (DNABERT-2), CPU (FAISS)

---

## Future Work

- Add abundance estimation for metagenomic data
- Support phylogenetic tree visualization
- Develop an online dashboard
- Integrate real-time eDNA collection support

---
