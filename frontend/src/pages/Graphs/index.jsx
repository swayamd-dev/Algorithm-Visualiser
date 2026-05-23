const GraphsPage = () => {
  return (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">🕸️</div>
      <h1 className="text-3xl font-bold text-white mb-4">Graph Algorithms</h1>
      <p className="text-gray-400 text-lg">
        Coming soon! Dijkstra, BFS, DFS, and MST visualizations.
      </p>
      <div className="mt-8 bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
        <p className="text-gray-300">Planned features:</p>
        <ul className="text-gray-400 mt-2 space-y-1">
          <li>• Interactive graph editor</li>
          <li>• Step-by-step Dijkstra visualization</li>
          <li>• BFS/DFS traversal animation</li>
          <li>• Minimum Spanning Tree (Prim's/Kruskal's)</li>
        </ul>
      </div>
    </div>
  )
}

export default GraphsPage