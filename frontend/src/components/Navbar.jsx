import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', name: 'Home', icon: '🏠' },
    { path: '/sorting', name: 'Sorting', icon: '📊' },
    { path: '/graphs', name: 'Graphs', icon: '🕸️' },
    { path: '/dp', name: 'DP', icon: '📐' },
    { path: '/benchmarks', name: 'Benchmarks', icon: '📈' },
  ]
  
  return (
    <nav className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">📚</span>
            <span className="text-white font-bold text-xl">DSA Visualiser</span>
          </Link>
          
          {/* Navigation Links */}
          <div className="flex space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${location.pathname === item.path 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar