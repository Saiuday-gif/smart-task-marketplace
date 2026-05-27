const TaskCard = ({ task, onAccept }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-bold text-gray-800 text-base line-clamp-1">{task.title}</h3>
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
            task.status === 'Open' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
          }`}>
            {task.status}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {task.description || 'No description provided.'}
        </p>
      </div>
      
      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <span className="text-lg font-bold text-green-600">₹{task.budget}</span>
        {task.status === 'Open' && (
          <button
            onClick={() => onAccept(task._id)}
            className="bg-gray-900 hover:bg-blue-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition shadow-sm"
          >
            Accept Task
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;