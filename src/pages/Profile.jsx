import { useEffect, useState } from "react";

function Profile({ username }) {
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    // Ambil data detail user dari database local
    const savedUsers = localStorage.getItem("registered_users");
    if (savedUsers) {
      const users = JSON.parse(savedUsers);
      const matchedUser = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
      if (matchedUser) {
        setProfileData(matchedUser);
      }
    }
  }, [username]);

  if (!profileData) {
    return (
      <div className="flex justify-center items-center mt-20 text-slate-500">
        Memuat data profil...
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-12 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Banner Dekoratif Biru */}
        <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-600 flex items-end p-6">
          <div className="w-20 h-20 bg-white rounded-2xl border-4 border-white flex justify-center items-center shadow-md translate-y-6">
            <span className="text-3xl">👤</span>
          </div>
        </div>

        {/* Detail Informasi */}
        <div className="pt-10 p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{profileData.username}</h2>
            <p className="text-sm text-slate-500">Anggota Resmi DotQuiz</p>
          </div>

          <hr className="border-slate-100" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-400 block mb-1 uppercase tracking-wider">Email</span>
              <span className="text-sm font-medium text-slate-800">{profileData.email}</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-400 block mb-1 uppercase tracking-wider">Tanggal Bergabung</span>
              <span className="text-sm font-medium text-slate-800">{profileData.joinedDate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;