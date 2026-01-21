import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { logout, user } = useAuth();

  return (
    <header className="bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-purple-600 font-bold text-lg">✓</span>
          </div>
          <h1 className="text-2xl font-bold text-white">
            Task Scheduler
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-sm text-purple-100 font-medium">
            {user?.email}
          </span>
          <button
            onClick={logout}
            className="px-4 py-2 text-sm font-medium text-purple-600 bg-white rounded-lg hover:bg-purple-50 transition-colors duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
