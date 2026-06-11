import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate("/login"); // Otomatis tendang ke halaman login setelah logout
  };

  // Jika user belum login, navbar tidak perlu muncul
  if (!user) return null;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <NavLink to="/" className="text-xl font-bold text-blue-600 tracking-wide">
              DotQuiz
            </NavLink>
          </div>

          {/* Menu Navigasi */}
          <div className="flex items-center space-x-1 md:space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition duration-150 ${
                  isActive ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              Mulai Kuis
            </NavLink>

            <NavLink
              to="/history"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition duration-150 ${
                  isActive ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              Riwayat
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition duration-150 ${
                  isActive ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              Profil ({user})
            </NavLink>

            <button
              onClick={handleLogoutClick}
              className="ml-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition duration-150 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;