import { useState } from 'react'
import { ArrayVisualiser } from '../../components/ArrayVisualiser'

export const SortingPage = () => {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90])
  const [isRunning, setIsRunning] = useState(false)
  const [comparingIndices, setComparingIndices] = useState([])
  const [swappingIndices, setSwappingIndices] = useState([])
  const [finalizedIndices, setFinalizedIndices] = useState([])
  const [currentStep, setCurrentStep] = useState('')
  const [message, setMessage] = useState('')

  const [explanationHistory, setExplanationHistory] = useState([])
  const [originalArray, setOriginalArray] = useState([])

  const generateRandomArray = () => {
    const newArray = Array.from({ length: 12 }, () => Math.floor(Math.random() * 80) + 10)
    setArray(newArray)
    resetHighlights()
  }

  const resetHighlights = () => {
    setComparingIndices([])
    setSwappingIndices([])
    setFinalizedIndices([])
    setCurrentStep('')
    setMessage('')
    setExplanationHistory([])
  }

  const addExplanation = (type, text) => {
    setExplanationHistory(prev => [
      ...prev,
      {
        id: Date.now(),
        type,
        text,
        time: new Date().toLocaleTimeString()
      }
    ])
  }

  const runAlgorithm = async (algorithm) => {
    if (isRunning) return
    
    setIsRunning(true)
    resetHighlights()
    setOriginalArray([...array])
    
    try {
      const response = await fetch(`http://localhost:8000/sort/${algorithm}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ array })
      })
      
      const data = await response.json()
      
      // Animate through steps
      for (const step of data.steps) {
        if (step.type === 'compare') {
          setComparingIndices(step.indices)
          setCurrentStep(`Comparing arr[${step.indices[0]}] (${step.values[0]}) with arr[${step.indices[1]}] (${step.values[1]})`)
          await new Promise(r => setTimeout(r, 300))
        } 
        else if (step.type === 'swap') {
          setSwappingIndices(step.indices)
          setCurrentStep(`Swapping arr[${step.indices[0]}] ↔ arr[${step.indices[1]}]`)
          setArray([...step.array])
          await new Promise(r => setTimeout(r, 400))
        }
        else if (step.type === 'set') {
          setCurrentStep(`Setting arr[${step.index}] = ${step.value}`)
          setArray([...step.array])
          await new Promise(r => setTimeout(r, 200))
        }
        else if (step.type === 'finalize') {
          setFinalizedIndices(prev => [...prev, step.index])
          setCurrentStep(`✓ Element at index ${step.index} is now in its final position`)
          await new Promise(r => setTimeout(r, 150))
        }
        else if (step.type === 'info') {
          setMessage(step.message)
          await new Promise(r => setTimeout(r, 500))
        }
        else if (step.type === 'complete') {
          setMessage(step.message)
        }
        
        if (
            step.type === 'swap' ||
            step.type === 'info' ||
            step.type === 'finalize'
        ) {
            fetch(
                'http://localhost:8000/ai/explain', 
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    }, 
                    body: JSON.stringify(
                        {
                            algorithm,
                            step
                        }
                    )
                }
            )
            .then(async res => {
                if (!res.ok){
                    throw new Error(`HTTP ${res.status}`)
                }
                return res.json()
            })
            .then(tutorData => {
                addExplanation(
                  step.type,
                  tutorData.explanation
                )
            })
            .catch(err => {
                console.error(
                    'AI tutor error: ', 
                    err
                )
            })
        }


        // Clear temporary highlights
        if (step.type !== 'compare' && step.type !== 'swap') {
          setComparingIndices([])
          setSwappingIndices([])
        }
      }
      
      setCurrentStep('Sorting complete! 🎉')
    } catch (error) {
      console.error('Error:', error)
      setMessage('Error connecting to backend. Make sure it\'s running on port 8000')
    } finally {
      setIsRunning(false)
    }
  }

  return (
  <div className="container mx-auto p-6">

    {/* Header */}
    <div className="bg-gray-800 rounded-lg p-6 mb-6">
      <h1 className="text-3xl font-bold mb-2 text-white">
        Sorting Algorithms
      </h1>
      <p className="text-gray-400">
        Visualizing array sorting with step-by-step execution
      </p>
    </div>

    {/* Control Panel */}
    <div className="bg-gray-800 rounded-lg p-4 mb-6">

      <div className="flex flex-wrap gap-3">

        <button
          onClick={generateRandomArray}
          disabled={isRunning}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition font-mono"
        >
          Random Array
        </button>

        <button
          onClick={() => runAlgorithm('quick')}
          disabled={isRunning}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition font-mono"
        >
          Quick Sort (O(n log n))
        </button>

        <button
          onClick={() => runAlgorithm('merge')}
          disabled={isRunning}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 transition font-mono"
        >
          Merge Sort (O(n log n))
        </button>

        <button
          onClick={() => runAlgorithm('bubble')}
          disabled={isRunning}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition font-mono"
        >
          Bubble Sort (O(n²))
        </button>

        <button
          onClick={() => runAlgorithm('insertion')}
          disabled={isRunning}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition font-mono"
        >
          Insertion Sort (O(n²))
        </button>

        <button
          onClick={() => runAlgorithm('selection')}
          disabled={isRunning}
          className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 disabled:opacity-50 transition font-mono"
        >
          Selection Sort (O(n²))
        </button>
      </div>

      {/* Status */}
      <div className="mt-4 p-3 bg-gray-900 rounded-lg">

        <div className="font-mono text-sm">
          <span className="text-gray-400">
            Status:
          </span>

          <span className="text-yellow-400 ml-2">
            {isRunning
              ? '▶ Running...'
              : '● Ready'}
          </span>
        </div>

        {currentStep && (
          <div className="font-mono text-sm mt-1">
            <span className="text-gray-400">
              Step:
            </span>

            <span className="text-blue-400 ml-2">
              {currentStep}
            </span>
          </div>
        )}

        {message && (
          <div className="font-mono text-sm mt-1">
            <span className="text-gray-400">
              Info:
            </span>

            <span className="text-green-400 ml-2">
              {message}
            </span>
          </div>
        )}
      </div>

    </div>

    {/* Original Array */}
    {originalArray.length > 0 && (
      <div className="bg-gray-800 rounded-lg p-4 mb-4">

        <h3 className="text-blue-400 font-bold mb-2">
          Original Array (Unsorted)
        </h3>

        <div className="flex gap-2 flex-wrap">
          {originalArray.map((num, i) => (
            <div
              key={i}
              className="bg-blue-600 px-3 py-2 rounded font-mono text-white"
            >
              {num}
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Array Visualizer */}
    <ArrayVisualiser
      array={array}
      comparingIndices={comparingIndices}
      swappingIndices={swappingIndices}
      finalizedIndices={finalizedIndices}
      showIndices={true}
    />

    {/* AI Tutor History BELOW GRAPH */}
    <div className="mt-6 bg-gray-900 rounded-lg p-4">

      <h3 className="text-cyan-400 font-bold mb-3">
        🤖 AI Tutor Explanation History
      </h3>

      <div className="max-h-80 overflow-y-auto space-y-3 pr-2">

        {explanationHistory.length === 0 && (
          <p className="text-gray-400">
            Run an algorithm to see explanations
          </p>
        )}

        {explanationHistory.map(item => (
          <div
            key={item.id}
            className="border border-gray-700 rounded-lg p-3 bg-gray-800"
          >
            <div className="flex items-center gap-2 mb-2">

              <span className="text-xs text-gray-400">
                {item.time}
              </span>

              <span
                className={`
                  px-2 py-1 rounded text-xs font-bold
                  ${
                    item.type === 'swap'
                      ? 'bg-red-900 text-red-300'
                      : item.type === 'compare'
                      ? 'bg-yellow-900 text-yellow-300'
                      : item.type === 'finalize'
                      ? 'bg-green-900 text-green-300'
                      : 'bg-blue-900 text-blue-300'
                  }
                `}
              >
                {item.type}
              </span>

            </div>

            <p className="text-gray-200">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Complexity Info */}
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">

      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="font-bold text-blue-400 mb-2">
          Quick Sort
        </h3>
        <p className="font-mono text-sm text-gray-300">
          Best: O(n log n)
        </p>
        <p className="font-mono text-sm text-gray-300">
          Avg: O(n log n)
        </p>
        <p className="font-mono text-sm text-gray-300">
          Worst: O(n²)
        </p>
      </div>

      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="font-bold text-purple-400 mb-2">
          Merge Sort
        </h3>
        <p className="font-mono text-sm text-gray-300">
          Best: O(n log n)
        </p>
        <p className="font-mono text-sm text-gray-300">
          Avg: O(n log n)
        </p>
        <p className="font-mono text-sm text-gray-300">
          Worst: O(n log n)
        </p>
      </div>

      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="font-bold text-red-400 mb-2">
          Bubble Sort
        </h3>
        <p className="font-mono text-sm text-gray-300">
          Best: O(n)
        </p>
        <p className="font-mono text-sm text-gray-300">
          Avg: O(n²)
        </p>
        <p className="font-mono text-sm text-gray-300">
          Worst: O(n²)
        </p>
      </div>

    </div>

  </div>
)
 
}