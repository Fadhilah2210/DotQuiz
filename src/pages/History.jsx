import { useEffect, useState } from "react";

function History({ username }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Tarik history kuis khusus milik user yang sedang login
    const savedHistory = localStorage.getItem(`quiz_history_${username}`);
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, [username]);

  const handleClearHistory = () => {
    if (window.confirm("Apakah Anda yakin ingin menghapus semua riwayat kuis Anda?")) {
      localStorage.removeItem(`quiz_history_${username}`);
      setHistory([]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 px-4">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Riwayat Kuis</h1>
          <p className="text-sm text-slate-500">Pantau perkembangan skor kuis Anda di sini</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="px-4 py-2 border border-slate-200 text-sm font-medium text-rose-600 bg-white hover:bg-rose-50 rounded-xl transition duration-150 cursor-pointer"
          >
            Hapus Semua
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <span className="text-4xl block mb-3">📊</span>
          <h3 className="text-lg font-semibold text-slate-800 mb-1">Belum Ada Riwayat</h3>
          <p className="text-slate-500 text-sm">Anda belum pernah mengerjakan kuis. Mulai kuis pertama Anda sekarang!</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Tanggal Main</th>
                  <th className="py-4 px-6 text-center">Total Soal</th>
                  <th className="py-4 px-6 text-center">Dikerjakan</th>
                  <th className="py-4 px-6 text-center text-emerald-600">Benar</th>
                  <th className="py-4 px-6 text-center text-rose-600">Salah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {history.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition duration-100">
                    <td className="py-4 px-6 font-medium text-slate-900">{record.date}</td>
                    <td className="py-4 px-6 text-center">{record.totalQuestions}</td>
                    <td className="py-4 px-6 text-center">{record.totalAnswered}</td>
                    <td className="py-4 px-6 text-center font-bold text-emerald-600 bg-emerald-50/30">{record.correctCount}</td>
                    <td className="py-4 px-6 text-center font-bold text-rose-600 bg-rose-50/30">{record.wrongCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default History;