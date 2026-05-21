import { motion } from 'framer-motion'

export const ArrayVisualiser = ({ 
  array, 
  comparingIndices = [], 
  swappingIndices = [],
  finalizedIndices = [],
  showIndices = true
}) => {
  // Find max value for scaling
  const maxValue = Math.max(...array)
  const maxBarHeight = 300 // pixels

  return (
    <div className="w-full bg-gray-800 rounded-lg p-6">
      {/* Bars Container */}
      <div className="flex items-end justify-center gap-2 h-96">
        {array.map((value, idx) => {
          // Calculate height as percentage of max
          const barHeight = (value / maxValue) * maxBarHeight
          
          const isComparing = comparingIndices.includes(idx)
          const isSwapping = swappingIndices.includes(idx)
          const isFinalized = finalizedIndices.includes(idx)
          
          // Determine bar color
          let barColor = '#3b82f6' // blue - unsorted
          if (isComparing) barColor = '#eab308' // yellow - comparing
          if (isSwapping) barColor = '#ef4444' // red - swapping
          if (isFinalized) barColor = '#22c55e' // green - sorted
          
          return (
            <div key={idx} className="flex flex-col items-center">
              {/* Value Label */}
              <div className="text-white text-sm font-mono mb-1">
                {value}
              </div>
              
              {/* Bar */}
              <div 
                className="w-12 rounded-t transition-all duration-200"
                style={{
                  height: `${barHeight}px`,
                  backgroundColor: barColor,
                  minHeight: '4px'
                }}
              />
              
              {/* Index Label */}
              {showIndices && (
                <div className="text-gray-400 text-xs font-mono mt-2">
                  arr[{idx}]
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {/* Legend */}
      <div className="mt-6 flex justify-center gap-6 text-sm font-mono">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="text-gray-300">Unsorted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span className="text-gray-300">Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-gray-300">Swapping</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-gray-300">Sorted ✓</span>
        </div>
      </div>
    </div>
  )
}