import { useState } from "react";
import { Link } from "react-router-dom";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Ambil daftar user dari localStorage
    const savedUsers = localStorage.getItem("registered_users");
    const users = savedUsers ? JSON.parse(savedUsers) : [];

    // Cari user yang cocok
    const foundUser = users.find(
      (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
    );

    if (foundUser) {
      onLogin(foundUser.username);
    } else {
      setError("Username atau password salah!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-slate-50 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-md border border-slate-200">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Masuk ke DotQuiz</h2>
          <p className="mt-2 text-sm text-slate-500">Silakan masukkan akun Anda untuk melanjutkan kuis</p>
        </div>

        {error && (
          <div className="p-3 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl text-center font-medium">
            ⚠️ {error}
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-sm"
              placeholder="Masukkan username Anda..."
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-sm"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition duration-150 shadow-sm cursor-pointer mt-2"
          >
            Masuk Sekarang
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 pt-2">
          Belum punya akun?{" "}
          <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;