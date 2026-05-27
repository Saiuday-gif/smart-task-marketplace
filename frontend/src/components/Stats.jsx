

const Stats = ({ tasks }) => {
  const openTasks = tasks.filter(task => task.status === 'Open').length;
  const acceptedTasks = tasks.filter(task => task.status === 'Accepted').length;
  const totalBudget = tasks.reduce((sum, task) => sum + Number(task.budget), 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <span className="text-gray-500 text-sm font-medium">Available Tasks</span>
        <span className="text-2xl font-bold text-blue-600 mt-1">{openTasks}</span>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <span className="text-gray-500 text-sm font-medium">Accepted Tasks</span>
        <span className="text-2xl font-bold text-orange-500 mt-1">{acceptedTasks}</span>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <span className="text-gray-500 text-sm font-medium">Total Volume</span>
        <span className="text-2xl font-bold text-green-600 mt-1">₹{totalBudget}</span>
      </div>
    </div>
  );
};

export default Stats;