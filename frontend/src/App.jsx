import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';

function App() {
  // 1. Tasks state will be initialized from localStorage if available, otherwise it will start as an empty array. This ensures that any previously created tasks will persist even after the user refreshes the page or closes and reopens the browser.
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('smarttask_marketplace');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [activeTab, setActiveTab] = useState('find');

  // 2. Task state will be saved to localStorage whenever it changes, ensuring that tasks persist across page reloads and browser sessions.
  useEffect(() => {
    localStorage.setItem('smarttask_marketplace', JSON.stringify(tasks));
  }, [tasks]);

  // 3. New task will be submitted from TaskForm component, we will add it to the tasks array with some additional details like id, status, and time. After adding a new task, we will automatically switch to the "Find Tasks" tab to show the newly added task in the marketplace.
  const handleTaskSubmit = (newTask) => {
    const taskWithDetails = { 
      ...newTask, 
      id: Date.now(), 
      status: 'Active',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setTasks((prevTasks) => [taskWithDetails, ...prevTasks]); // New tasks are added to the top of the list
    setActiveTab('find'); // After posting a task, automatically switch to the "Find Tasks" tab to see it in the marketplace.
  };

  // 4. To archive (or remove) a task from the marketplace, we can simply filter it out from the tasks array. This will also trigger the useEffect to update localStorage.
  const handleArchiveTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* POST A TASK TAB (Create Task Form) */}
        {activeTab === 'post' && (
          <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Task</h2>
            <TaskForm onSubmit={handleTaskSubmit} submitLabel="Save Task" />
          </div>
        )}

        {/* FIND TASKS TAB (Marketplace Grid View) */}
        {activeTab === 'find' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-gray-200 pb-4">
              <h2 className="text-xl font-bold text-gray-800">Available Marketplace Tasks</h2>
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200">
                Total: {tasks.length} Tasks
              </span>
            </div>

            {tasks.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center text-gray-500">
                No tasks available at the moment. Click "Post a Task" to create one!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map((task) => (
                  <div key={task.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
                          {task.title}
                        </h3>
                        <span className="text-xs font-bold bg-green-50 text-green-600 px-2.5 py-1 rounded-md border border-green-100 shrink-0">
                          {task.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-3 whitespace-pre-wrap line-clamp-4">
                        {task.description}
                      </p>
                    </div>
                    
                    <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-xs text-gray-400">🕒 {task.time || 'Just now'}</span>
                      <button 
                        onClick={() => handleArchiveTask(task.id)}
                        className="text-sm font-semibold text-red-500 hover:text-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}

export default App;