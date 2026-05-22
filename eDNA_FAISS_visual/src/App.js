import React, { useRef, useState, useMemo } from 'react'
import Plot from 'react-plotly.js'
import { motion, AnimatePresence } from 'framer-motion'

// FAISS Indexing Visualizer — polished dashboard
// Tech: React + Tailwind (Play CDN) + react-plotly.js + Framer Motion
// This file is intentionally self-contained and simulates k-mer (2D) and DNABERT (3D) embeddings.
// Controls: Switch between Quick Search (2D) and Deep Search (3D). Run FAISS generates a query and draws lines
// to k-nearest neighbors to demonstrate how FAISS retrieves candidates. This is conceptual — replace the
// simulated data with real embeddings and indices in a production integration.

// Utility: seeded RNG so the demo behaves deterministically across refreshes
function createRand(seed = 42) {
  let t = seed
  return function rand() {
    t += 0x6D2B79F5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function euclid(a, b) {
  return Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0))
}

export default function App() {
  const rand = useMemo(() => createRand(12345), [])
  function randn(scale = 1) {
    // Box-Muller
    const u1 = rand() || 1e-9
    const u2 = rand() || 1e-9
    const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
    return z0 * scale
  }

  function genCluster(center, n, dim = 2, sigma = 0.4) {
    const pts = []
    for (let i = 0; i < n; i++) pts.push(Array.from({ length: dim }, (_, d) => center[d] + randn(sigma)))
    return pts
  }

  // Simulated datasets
  const data2D = useMemo(() => {
    const centers = [[1, 1], [5, 5], [9, 1]]
    const pts = centers.flatMap((c, i) => genCluster(c, 70, 2, 0.35))
    const labels = centers.flatMap((c, i) => Array(70).fill(`Species ${['Coral', 'Kelp', 'Fish'][i]}`))
    return { pts, labels }
  }, [])

  const data3D = useMemo(() => {
    const centers = [[1, 1, 1], [5, 4, 6], [8, 2, 5], [3, 8, 2]]
    const pts = centers.flatMap((c, i) => genCluster(c, 80, 3, 0.45))
    const labels = centers.flatMap((c, i) => Array(80).fill(i < 3 ? ['Species A', 'Species B', 'Species C'][i] : 'Unknown'))
    return { pts, labels }
  }, [])

  // UI state
  const [tab, setTab] = useState('quick') // 'quick' | 'deep'
  const [k, setK] = useState(3)
  const [query2D, setQuery2D] = useState(null)
  const [query3D, setQuery3D] = useState(null)
  const [knn2D, setKnn2D] = useState([])
  const [knn3D, setKnn3D] = useState([])

  const plotRef = useRef(null)

  // Colors: vibrant palette
  const palette2D = ['#3B82F6', '#8B5CF6', '#FB923C'] // blue, purple, orange
  const palette3D = ['#06B6D4', '#7C3AED', '#F59E0B', '#10B981'] // teal, purple, yellow, green

  // Build plot traces
  const build2DTraces = () => {
    const clusters = {}
    data2D.pts.forEach((p, i) => {
      const lbl = data2D.labels[i]
      if (!clusters[lbl]) clusters[lbl] = { x: [], y: [], text: [] }
      clusters[lbl].x.push(p[0]); clusters[lbl].y.push(p[1]); clusters[lbl].text.push(`${lbl} (${i})`)
    })

    const traces = Object.keys(clusters).map((lbl, idx) => ({
      x: clusters[lbl].x,
      y: clusters[lbl].y,
      text: clusters[lbl].text,
      hoverinfo: 'text',
      mode: 'markers',
      type: 'scatter',
      name: lbl,
      marker: { size: 7, color: palette2D[idx % palette2D.length], opacity: 0.95, line: { width: 0.5, color: '#111827' } }
    }))

    // query + kNN lines
    if (query2D) {
      traces.push({ x: [query2D[0]], y: [query2D[1]], mode: 'markers', type: 'scatter', name: 'Query', marker: { size: 12, symbol: 'x', color: '#00ff00' }, text: ['Query'], hoverinfo: 'text' })
      knn2D.forEach((n, i) => {
        const pt = data2D.pts[n.idx]
        traces.push({ x: [query2D[0], pt[0]], y: [query2D[1], pt[1]], mode: 'lines', type: 'scatter', name: `NN ${i+1}`, line: { width: 2.5, dash: 'dashdot', color: '#22c55e' } })
      })
    }

    return traces
  }

  const layout2D = {
    title: 'Quick Search — k-mer vectors (2D)',
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.02)',
    xaxis: { title: 'Feature 1' }, yaxis: { title: 'Feature 2' },
    legend: { orientation: 'h' },
    margin: { l: 50, r: 20, t: 60, b: 50 }
  }

  const build3DTraces = () => {
    const clusters = {}
    data3D.pts.forEach((p, i) => {
      const lbl = data3D.labels[i]
      if (!clusters[lbl]) clusters[lbl] = { x: [], y: [], z: [], text: [] }
      clusters[lbl].x.push(p[0]); clusters[lbl].y.push(p[1]); clusters[lbl].z.push(p[2]); clusters[lbl].text.push(`${lbl} (${i})`)
    })

    const traces = Object.keys(clusters).map((lbl, idx) => ({
      x: clusters[lbl].x,
      y: clusters[lbl].y,
      z: clusters[lbl].z,
      text: clusters[lbl].text,
      hoverinfo: 'text',
      mode: 'markers',
      type: 'scatter3d',
      name: lbl,
      marker: { size: 4, color: palette3D[idx % palette3D.length], opacity: 0.9 }
    }))

    if (query3D) {
      traces.push({ x: [query3D[0]], y: [query3D[1]], z: [query3D[2]], mode: 'markers', type: 'scatter3d', name: 'Query', marker: { size: 8, symbol: 'x', color: '#00ff00' }, text: ['Query'], hoverinfo: 'text' })
      knn3D.forEach((n, i) => {
        const pt = data3D.pts[n.idx]
        traces.push({ x: [query3D[0], pt[0]], y: [query3D[1], pt[1]], z: [query3D[2], pt[2]], mode: 'lines', type: 'scatter3d', name: `NN ${i+1}`, line: { width: 3, color: '#22c55e' } })
      })
    }

    return traces
  }

  const layout3D = {
    title: 'Deep Search — DNABERT embeddings (3D)',
    paper_bgcolor: 'rgba(0,0,0,0)',
    scene: { xaxis: { title: 'Dim 1' }, yaxis: { title: 'Dim 2' }, zaxis: { title: 'Dim 3' } },
    margin: { l: 0, r: 0, t: 60, b: 0 }
  }

  // Actions
  function runFaiss2D() {
    // pick a random cluster center + jitter
    const centers = [[1, 1], [5, 5], [9, 1]]
    const c = centers[Math.floor(rand() * centers.length)]
    const q = [c[0] + randn(0.5), c[1] + randn(0.5)]
    setQuery2D(q)
    const dists = data2D.pts.map((p, idx) => ({ idx, dist: euclid(p, q) }))
    dists.sort((a, b) => a.dist - b.dist)
    setKnn2D(dists.slice(0, k))
  }

  function runFaiss3D() {
    const centers = [[1, 1, 1], [5, 4, 6], [8, 2, 5], [3, 8, 2]]
    const c = centers[Math.floor(rand() * centers.length)]
    const q = [c[0] + randn(0.6), c[1] + randn(0.6), c[2] + randn(0.6)]
    setQuery3D(q)
    const dists = data3D.pts.map((p, idx) => ({ idx, dist: euclid(p, q) }))
    dists.sort((a, b) => a.dist - b.dist)
    setKnn3D(dists.slice(0, k))
  }

  function resetAll() {
    setQuery2D(null); setQuery3D(null); setKnn2D([]); setKnn3D([])
  }

  async function downloadCurrent(filename = 'plot.png') {
    if (!plotRef.current) return
    try {
      const gd = plotRef.current && plotRef.current.getPlotly ? plotRef.current.getPlotly() : plotRef.current
      if (gd && gd.toImage) {
        const url = await gd.toImage({ format: 'png', width: 1400, height: 900 })
        const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
      } else alert('Download not supported in this environment')
    } catch (err) { console.error(err); alert('Could not download image') }
  }

  // Small UI components
  const TabButton = ({ id, label }) => (
    <button
      onClick={() => setTab(id)}
      className={`px-5 py-2 rounded-full font-medium transition-colors ${tab === id ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-lg' : 'bg-white/6 text-white/90 hover:bg-white/12'}`}>
      {label}
    </button>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-slate-900 to-slate-800 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">FAISS Indexing Visualizer for eDNA Search</h1>
            <p className="mt-1 text-sm text-white/70">Compare Quick Search (k-mer, 2D) vs Deep Search (DNABERT, 3D). Interactive demo of FAISS-style retrieval.</p>
          </div>
          <div className="flex items-center gap-3">
            <TabButton id="quick" label="Quick Search" />
            <TabButton id="deep" label="Deep Search" />
          </div>
        </header>

        <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-white/4 to-white/2 rounded-3xl p-6 shadow-2xl backdrop-blur-sm">
          <div className="md:flex md:gap-6">
            <div className="md:flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => (tab === 'quick' ? runFaiss2D() : runFaiss3D())} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 shadow">Run FAISS Query</button>
                  <button onClick={resetAll} className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10">Reset</button>
                  <button onClick={() => downloadCurrent(tab === 'quick' ? 'quick-search.png' : 'deep-search.png')} className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400">Download Plot</button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-white/80">k-neighbors</div>
                  <input type="range" min={1} max={10} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-40" />
                  <div className="w-10 text-right font-medium">{k}</div>
                </div>
              </div>

              <div className="bg-transparent rounded-xl p-2" style={{ height: 560 }}>
                <AnimatePresence mode="wait">
                  {tab === 'quick' ? (
                    <motion.div key="plot2d" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                      <Plot
                        ref={plotRef}
                        data={build2DTraces()}
                        layout={layout2D}
                        useResizeHandler
                        style={{ width: '100%', height: '100%' }}
                        config={{ responsive: true, displayModeBar: true }}
                      />
                    </motion.div>
                  ) : (
                    <motion.div key="plot3d" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <Plot
                        ref={plotRef}
                        data={build3DTraces()}
                        layout={layout3D}
                        useResizeHandler
                        style={{ width: '100%', height: '100%' }}
                        config={{ responsive: true, displayModeBar: true }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <aside className="md:w-80 mt-6 md:mt-0">
              <div className="p-4 rounded-2xl bg-gradient-to-b from-white/6 to-white/3 shadow-inner">
                <h3 className="text-lg font-semibold mb-2">Query & Neighbors</h3>
                <div className="text-sm text-white/80 mb-3">Current view: <span className="font-medium">{tab === 'quick' ? 'Quick Search (2D)' : 'Deep Search (3D)'}</span></div>

                {tab === 'quick' ? (
                  <div>
                    <div className="mb-2">Query point: <span className="font-mono ml-2">{query2D ? `${query2D.map((v)=>v.toFixed(2)).join(', ')}` : '—'}</span></div>
                    <div className="mb-2 font-semibold">Top {k} neighbors</div>
                    <ol className="list-decimal pl-6 text-sm space-y-1 max-h-56 overflow-auto">
                      {knn2D.length ? knn2D.map((n, i) => (
                        <li key={i} className="flex justify-between"><span>Idx {n.idx}</span><span className="text-white/70">{n.dist.toFixed(3)}</span></li>
                      )) : <li className="text-white/60">No query yet — run FAISS</li>}
                    </ol>
                  </div>
                ) : (
                  <div>
                    <div className="mb-2">Query point: <span className="font-mono ml-2">{query3D ? `${query3D.map((v)=>v.toFixed(2)).join(', ')}` : '—'}</span></div>
                    <div className="mb-2 font-semibold">Top {k} neighbors</div>
                    <ol className="list-decimal pl-6 text-sm space-y-1 max-h-56 overflow-auto">
                      {knn3D.length ? knn3D.map((n, i) => (
                        <li key={i} className="flex justify-between"><span>Idx {n.idx}</span><span className="text-white/70">{n.dist.toFixed(3)}</span></li>
                      )) : <li className="text-white/60">No query yet — run FAISS</li>}
                    </ol>
                  </div>
                )}

                <div className="mt-4 text-xs text-white/60">Tip: This demo uses simulated embeddings to illustrate FAISS's nearest-neighbor behavior. Replace the simulated data with real vectors and call your FAISS service to drive queries.</div>
              </div>
            </aside>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
