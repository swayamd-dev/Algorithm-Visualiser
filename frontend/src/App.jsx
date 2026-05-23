import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { SortingPage } from './pages/Sorting'
import GraphsPage from './pages/Graphs'
import DpPage from './pages/DynamicProgramming'
import BenchmarksPage from './pages/Benchmarks'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sorting" element={<SortingPage />} />
            <Route path="/graphs" element={<GraphsPage />} />
            <Route path="/dp" element={<DpPage />} />
            <Route path="/benchmarks" element={<BenchmarksPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App