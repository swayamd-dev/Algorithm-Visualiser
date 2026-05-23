import { Link } from 'react-router-dom'

const Home = () => {
  const algorithms = [
    { name: 'Sorting Algorithms', path: '/sorting', icon: '📊', color: 'blue', description: 'Quick Sort, Merge Sort, Bubble Sort, Insertion Sort, Selection Sort' },
    { name: 'Graph Algorithms', path: '/graphs', icon: '🕸️', color: 'green', description: 'Dijkstra, BFS, DFS, MST (Coming Soon)' },
    { name: 'Dynamic Programming', path: '/dp', icon: '📐', color: 'purple', description: 'LCS, Knapsack (Coming Soon)' },
    { name: 'Performance Benchmarks', path: '/benchmarks', icon: '📈', color: 'orange', description: 'Compare algorithm runtimes (Coming Soon)' },
  ]
  
  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          DSA Algorithm Visualiser
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Learn Data Structures and Algorithms through interactive visualizations.
          Watch algorithms execute step-by-step in real-time.
        </p>
      </div>
      
      {/* Algorithm Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {algorithms.map((algo) => (
          <Link
            key={algo.path}
            to={algo.path}
            className={`bg-gray-800 rounded-lg p-6 hover:shadow-xl transition-all transform hover:-translate-y-1 border-t-4 border-${algo.color}-500`}
          >
            <div className="text-4xl mb-3">{algo.icon}</div>
            <h2 className="text-xl font-bold text-white mb-2">{algo.name}</h2>
            <p className="text-gray-400 text-sm">{algo.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home