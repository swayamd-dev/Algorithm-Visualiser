import { useState } from 'react'
import { ArrayVisualizer } from '../../components/ArrayVisualiser'
import { api } from '../../services/api'

export const SortingPage = () => {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90])
  const [isRunning, setIsRunning] = useState(false)
  const [comparingIndices, setComparingIndices] = useState([])
  const [swappingIndices, setSwappingIndices] = useState([])
  const [finalizedIndices, setFinalizedIndices] = useState([])

  const generateRandomArray = () => {
    const newArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100) + 1)
    setArray(newArray)
    setComparingIndices([])
    setSwappingIndices([])
    setFinalizedIndices([])
  }

  const runAlgorithm = async (algorithm) => {
    setIsRunning(true)
    setComparingIndices([])
    setSwappingIndices([])
    setFinalizedIndices([])
    
    // For demo - showing alert until backend is ready
    alert(`Running ${algorithm} sort - Backend setup coming next!`)
    
    setIsRunning(false)
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Sorting Algorithms</h1>
      
      <div className="mb-4 space-x-2">
        <button 
          onClick={generateRandomArray}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Random Array
        </button>
        <button 
          onClick={() => runAlgorithm('quick')}
          disabled={isRunning}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          Quick Sort
        </button>
        <button 
          onClick={() => runAlgorithm('merge')}
          disabled={isRunning}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50"
        >
          Merge Sort
        </button>
        <button 
          onClick={() => runAlgorithm('bubble')}
          disabled={isRunning}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
        >
          Bubble Sort
        </button>
      </div>

      <ArrayVisualizer 
        array={array}
        comparingIndices={comparingIndices}
        swappingIndices={swappingIndices}
        finalizedIndices={finalizedIndices}
      />
    </div>
  )
}