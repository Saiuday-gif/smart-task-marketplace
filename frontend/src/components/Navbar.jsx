const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold bg-gradient-to-right from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              SmartTask
            </span>
            <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">
              Marketplace
            </span>
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-3">
            {/* Find Tasks Button */}
            <button
              onClick={() => setActiveTab('find')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'find'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              🚀 Find Tasks
            </button>

            {/* Post a Task Button */}
            <button
              onClick={() => setActiveTab('post')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'post'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              ➕ Post a Task
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;

