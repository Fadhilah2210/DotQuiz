import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Quiz from "./pages/Quiz";
import Profile from "./pages/Profile";
import History from "./pages/History";

function App() {
  const [user, setUser] = useState(null);
  const [quizResults, setQuizResults] = useState(null);
  const [isQuizActive, setIsQuizActive] = useState(false);
  const navigate = useNavigate();

  // Cek session login saat aplikasi pertama kali dimuat
  useEffect(() => {
    const loggedInUser = localStorage.getItem("current_user");
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  }, []);

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem("current_user", username);
    navigate("/"); // Arahkan ke dashboard/mulai kuis setelah login
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("current_user");
    setIsQuizActive(false);
    setQuizResults(null);
  };

  const handleQuizFinished = (answers, totalQuestions) => {
    const totalAnswered = answers.length;
    const correctCount = answers.filter((ans) => ans.isCorrect).length;
    const wrongCount = totalAnswered - correctCount;

    const results = {
      totalQuestions,
      totalAnswered,
      correctCount,
      wrongCount,
    };

    setQuizResults(results);
    setIsQuizActive(false);

    // --- LOGIC SIMPAN HISTORY KUIS ---
    const savedHistory = localStorage.getItem(`quiz_history_${user}`);
    const historyList = savedHistory ? JSON.parse(savedHistory) : [];
    
    const newRecord = {
      id: Date.now(),
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      ...results,
    };

    localStorage.setItem(`quiz_history_${user}`, JSON.stringify([newRecord, ...historyList]));
  };

  const handleStartQuiz = () => {
    setQuizResults(null);
    setIsQuizActive(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar otomatis muncul jika user sudah login */}
      <Navbar user={user} onLogout={handleLogout} />

      {/* Konten Utama Aplikasi */}
      <div className="flex-1">
        <Routes>
          {/* Halaman Auth */}
          <Route 
            path="/login" 
            element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/register" 
            element={!user ? <Register /> : <Navigate to="/" />} 
          />

          {/* Halaman Terproteksi (Harus Login) */}
          <Route
            path="/"
            element={
              user ? (
                isQuizActive ? (
                  <Quiz username={user} onQuizFinished={handleQuizFinished} />
                ) : (
                  // Tampilan Dashboard Utama (Putih & Biru Modern)
                  <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-sm border border-slate-200 text-center">
                    {quizResults ? (
                      <>
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Kuis Selesai! 🎉</h1>
                        <p className="text-slate-500 mb-6">Kerja bagus, <strong className="text-slate-800">{user}</strong>!</p>
                        <div className="bg-slate-50 p-4 rounded-xl space-y-3 text-left border border-slate-200 mb-6">
                          <div className="flex justify-between text-sm text-slate-600">
                            <span>Total Soal:</span>
                            <span className="font-semibold text-slate-900">{quizResults.totalQuestions}</span>
                          </div>
                          <div className="flex justify-between text-sm text-slate-600">
                            <span>Soal Dikerjakan:</span>
                            <span className="font-semibold text-slate-900">{quizResults.totalAnswered}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-emerald-600">Jawaban Benar:</span>
                            <span className="font-bold text-emerald-600">{quizResults.correctCount}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-rose-600">Jawaban Salah:</span>
                            <span className="font-bold text-rose-600">{quizResults.wrongCount}</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <h1 className="text-3xl font-extrabold text-slate-950 mb-2">DotQuiz</h1>
                        <p className="text-slate-500 mb-8">Uji wawasan Anda dengan soal-soal pilihan ganda terupdate.</p>
                      </>
                    )}

                    <button
                      onClick={handleStartQuiz}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition duration-150 shadow-sm cursor-pointer"
                    >
                      {quizResults ? "Ulangi Kuis" : "Mulai Kuis Sekarang"}
                    </button>
                  </div>
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Halaman Profil */}
          <Route 
            path="/profile" 
            element={user ? <Profile username={user} /> : <Navigate to="/login" />} 
          />

          {/* Halaman History */}
          <Route 
            path="/history" 
            element={user ? <History username={user} /> : <Navigate to="/login" />} 
          />

          {/* Rute tidak dikenal otomatis lempar ke dashboard */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;