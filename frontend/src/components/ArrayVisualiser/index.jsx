import { motion } from 'framer-motion'

export const ArrayVisualizer = ({ 
  array, 
  comparingIndices = [], 
  swappingIndices = [],
  finalizedIndices = [],
  showIndices = true
}) => {
  // Find max value for scaling
  const maxValue = Math.max(...array)
  
  // Fixed height container in pixels (not percentage)
  const maxBarHeight = 280 // pixels

  return (
    <div className="w-full">
      {/* Visualization Area with Bars */}
      <div className="flex items-end justify-center gap-3 p-6 bg-gray-800 rounded-lg min-h-[400px]">
        {array.map((value, idx) => {
          // Calculate height in pixels
          const barHeight = (value / maxValue) * maxBarHeight
          
          const isComparing = comparingIndices.includes(idx)
          const isSwapping = swappingIndices.includes(idx)
          const isFinalized = finalizedIndices.includes(idx)
          
          let bgColor = '#3b82f6' // blue default
          let borderStyle = {}
          
          if (isComparing) {
            bgColor = '#eab308' // yellow
            borderStyle = { border: '2px solid #fbbf24' }
          }
          if (isSwapping) {
            bgColor = '#ef4444' // red
            borderStyle = { border: '2px solid #ef4444' }
          }
          if (isFinalized) {
            bgColor = '#22c55e' // green
            borderStyle = { border: '2px solid #4ade80' }
          }
          
          return (
            <div key={idx} className="flex flex-col items-center">
              {/* Value Label */}
              <div className="text-sm font-mono font-bold text-white mb-1">
                {value}
              </div>
              
              {/* Bar */}
              <div
                className="w-14 rounded-t transition-all duration-200"
                style={{
                  height: `${barHeight}px`,
                  backgroundColor: bgColor,
                  ...borderStyle,
                  minHeight: '4px'
                }}
              />
              
              {/* Index Label */}
              {showIndices && (
                <div className="text-xs text-gray-400 mt-2 font-mono">
                  arr[{idx}]
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {/* Legend */}
      <div className="mt-4 p-3 bg-gray-800 rounded-lg text-sm font-mono">
        <div className="flex gap-6 justify-center flex-wrap">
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
    </div>
  )
}