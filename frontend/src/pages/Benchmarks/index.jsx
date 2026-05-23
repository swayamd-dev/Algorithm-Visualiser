const BenchmarksPage = () => {
  return (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">📈</div>
      <h1 className="text-3xl font-bold text-white mb-4">Performance Benchmarks</h1>
      <p className="text-gray-400 text-lg">
        Coming soon! Compare algorithm performance with real-time charts.
      </p>
      <div className="mt-8 bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
        <p className="text-gray-300">Planned features:</p>
        <ul className="text-gray-400 mt-2 space-y-1">
          <li>• Runtime comparison charts</li>
          <li>• Theoretical complexity overlays</li>
          <li>• Input size sliders</li>
          <li>• Export benchmark data</li>
        </ul>
      </div>
    </div>
  )
}

export default BenchmarksPage