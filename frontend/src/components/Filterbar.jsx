const FilterBar = ({ filters, setFilters }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-40">
          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
            Priority
          </label>
          <select
            className="input"
            value={filters.priority}
            onChange={(e) =>
              setFilters({ ...filters, priority: e.target.value })
            }
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="flex-1 min-w-40">
          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
            Status
          </label>
          <select
            className="input"
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value })
            }
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <button
          onClick={() => setFilters({ priority: "", status: "" })}
          className="px-4 py-2.5 text-sm font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200 h-10 mt-6"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
