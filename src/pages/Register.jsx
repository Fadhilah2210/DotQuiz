import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (username.length < 4) {
      setError("Username minimal harus 4 karakter!");
      return;
    }

    // Ambil user yang sudah ada
    const savedUsers = localStorage.getItem("registered_users");
    const users = savedUsers ? JSON.parse(savedUsers) : [];

    // Cek apakah username sudah terpakai
    const isExist = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
    if (isExist) {
      setError("Username sudah terdaftar! Gunakan nama lain.");
      return;
    }

    // Buat data pengguna baru
    const newUser = {
      id: Date.now(),
      username,
      email,
      password,
      joinedDate: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
    };

    // Simpan kembali ke localStorage
    localStorage.setItem("registered_users", JSON.stringify([...users, newUser]));

    setSuccess("Registrasi Berhasil! Mengalihkan ke halaman login...");
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-slate-50 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-md border border-slate-200">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Daftar Akun Baru</h2>
          <p className="mt-2 text-sm text-slate-500">Lengkapi formulir untuk membuat akun baru Anda</p>
        </div>

        {error && (
          <div className="p-3 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl text-center font-medium">
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="p-3 text-sm text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-xl text-center font-medium">
            🎉 {success}
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleRegister}>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-sm"
              placeholder="Masukkan username minimal 4 karakter..."
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-sm"
              placeholder="nama@email.com"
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
            Daftar Sekarang
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 pt-2">
          Sudah punya akun?{" "}
          <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;