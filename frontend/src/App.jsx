import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { SortingPage } from './pages/Sorting'
import { GraphsPage } from './pages/Graphs'
import { DpPage } from './pages/DynamicProgramming'
import { BenchmarksPage } from './pages/Benchmarks'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900">
        {/* Navigation Bar */}
        <nav className="bg-gray-800 p-4 shadow-lg">
          <div className="container mx-auto">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-white">DSA Algorithm Visualiser</h1>
              <div className="flex gap-4">
                <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md hover:bg-gray-700 transition">
                  Sorting
                </Link>
                <Link to="/graphs" className="text-gray-300 hover:text-white px-3 py-2 rounded-md hover:bg-gray-700 transition">
                  Graphs
                </Link>
                <Link to="/dp" className="text-gray-300 hover:text-white px-3 py-2 rounded-md hover:bg-gray-700 transition">
                  DP
                </Link>
                <Link to="/benchmarks" className="text-gray-300 hover:text-white px-3 py-2 rounded-md hover:bg-gray-700 transition">
                  Benchmarks
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <Routes>
          <Route path="/" element={<SortingPage />} />
          <Route path="/graphs" element={<GraphsPage />} />
          <Route path="/dp" element={<DpPage />} />
          <Route path="/benchmarks" element={<BenchmarksPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App