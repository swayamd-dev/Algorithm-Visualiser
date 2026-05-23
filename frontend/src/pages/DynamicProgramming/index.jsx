const DpPage = () => {
  return (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">📐</div>
      <h1 className="text-3xl font-bold text-white mb-4">Dynamic Programming</h1>
      <p className="text-gray-400 text-lg">
        Coming soon! LCS, Knapsack, and sequence alignment visualizations.
      </p>
      <div className="mt-8 bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
        <p className="text-gray-300">Planned features:</p>
        <ul className="text-gray-400 mt-2 space-y-1">
          <li>• LCS (Longest Common Subsequence)</li>
          <li>• 0/1 Knapsack Problem</li>
          <li>• DP table visualization</li>
          <li>• Traceback path highlighting</li>
        </ul>
      </div>
    </div>
  )
}

export default DpPage