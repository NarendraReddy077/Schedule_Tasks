import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Filterbar from "../components/Filterbar";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { TaskProvider, useTasks } from "../context/TaskContext";

const DashboardContent = () => {
  const { tasks, loadTasks, addTask, editTask, removeTask, loading } =
    useTasks();

  const [filters, setFilters] = useState({
    priority: "",
    status: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    loadTasks(filters);
  }, [filters]);

  return (
    <>
      <Navbar />

      <main className="bg-gradient-to-br from-purple-50 via-white to-indigo-50 min-h-screen">
        <div className="max-w-6xl mx-auto p-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Your Tasks
              </h2>
              <p className="text-gray-600 text-sm mt-1">Manage and organize your tasks</p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2.5 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
            >
              + Add Task
            </button>
          </div>

          <Filterbar filters={filters} setFilters={setFilters} />

          {loading ? (
            <div className="mt-12 text-center">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
              <p className="text-gray-600 mt-4">Loading your tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="mt-12 text-center py-12 bg-white rounded-2xl border border-gray-200">
              <div className="text-5xl mb-4">📋</div>
              <p className="text-gray-600 text-lg">No tasks found yet</p>
              <p className="text-gray-500 text-sm mt-2">Create your first task to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => {
                    setEditingTask(task);
                    setShowModal(true);
                  }}
                  onDelete={() => removeTask(task.id)}
                  onToggle={async () => {
                    const newStatus = task.status === "completed" ? "pending" : "completed";
                    await editTask(task.id, { status: newStatus });
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <TaskModal
          initialData={editingTask}
          onSave={(data) =>
            editingTask
              ? editTask(editingTask.id, data)
              : addTask(data)
          }
          onClose={() => {
            setEditingTask(null);
            setShowModal(false);
          }}
        />
      )}
    </>
  );
};

const Dashboard = () => (
  <TaskProvider>
    <DashboardContent />
  </TaskProvider>
);

export default Dashboard;
