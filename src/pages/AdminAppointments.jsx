import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function AdminAppointments() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [appointments, setAppointments] = useState([]);

  // حماية الصفحة وجلب البيانات
  useEffect(() => {
    const loggedInAdmin = localStorage.getItem("beatcare_admin_session");
    if (!loggedInAdmin) {
      navigate("/");
      return;
    }

    const raw = localStorage.getItem("beatcare_appointments");
    if (raw) {
      const data = JSON.parse(raw);
      setAppointments(data.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)));
    }
  }, [navigate]);

  const handleComplete = (id) => {
    const updated = appointments.map((appt) => 
      appt.id === id ? { ...appt, status: "Completed" } : appt
    );
    setAppointments(updated);
    localStorage.setItem("beatcare_appointments", JSON.stringify(updated));
  };

  const handleLogout = () => {
    localStorage.removeItem("beatcare_admin_session");
    navigate("/");
  };

  return (
    <AuthLayout>
      <div className="flex h-screen w-full overflow-hidden bg-[#0a0c10] text-white font-sans">
        
        {/* ✅ البانيل الأيسر (نفس تصميم الداش بورد تماماً) */}
        <aside className={`transition-all duration-300 border-r-2 border-black bg-[#121418] flex flex-col ${isSidebarOpen ? "w-72" : "w-0 opacity-0 invisible overflow-hidden"}`}>
          <div className="flex flex-col pt-12 pl-10"> 
            <h2 className="text-3xl font-black text-sky-400 tracking-tighter uppercase leading-none block">
              BEAT CARE
            </h2>
          </div>

          <nav className="flex-1 px-4 space-y-3 mt-12">
            <NavItem icon="📊" label="DASHBOARD" onClick={() => navigate("/admin")} />
            <NavItem icon="📅" label="APPOINTMENTS" active onClick={() => navigate("/admin-appointments")} />
            <NavItem icon="👥" label="CLIENTS" />
            <NavItem icon="⚙️" label="SETTINGS" />
          </nav>
          
          <div className="p-8 border-t border-white/5">
             <button onClick={handleLogout} className="text-red-500 font-black text-lg uppercase tracking-[0.2em] hover:text-red-400 transition-colors flex items-center gap-2 w-full">
               LOGOUT
             </button>
          </div>
        </aside>

        {/* المحتوى الرئيسي */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="p-10 flex items-center gap-6">
            {/* زر فتح وإغلاق السايد بار */}
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
              className="p-3 bg-white/5 rounded-xl border-2 border-white/10 text-2xl hover:bg-white/10 transition-all"
            >
              ☰
            </button>
            <h1 className="text-4xl font-black uppercase tracking-tight">
              MANAGE <span className="text-sky-400">APPOINTMENTS</span>
            </h1>
          </header>

          <main className="flex-grow px-10 pb-10 flex flex-col overflow-y-auto custom-scrollbar">
            <div className="grid gap-4 max-w-5xl">
              {appointments.length === 0 ? (
                <div className="py-20 text-center text-white/20 italic text-xl border-2 border-dashed border-white/5 rounded-[2.5rem]">
                  No appointments found.
                </div>
              ) : (
                appointments.map((appt) => (
                  <div key={appt.id} className="bg-[#121418] border-2 border-white/5 p-6 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6 hover:border-sky-500/30 transition-all shadow-xl">
                    <div className="flex items-center gap-6">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl border-2 ${appt.status === 'Completed' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-white/5 border-white/10 text-white/40'}`}>
                        {appt.status === 'Completed' ? "✅" : "⏳"}
                      </div>
                      <div>
                        <h3 className="text-xl font-black uppercase tracking-tight">{appt.serviceName}</h3>
                        <p className="text-sky-400 font-black text-sm">{appt.date} — {appt.time}</p>
                        <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mt-2 bg-white/5 px-2 py-0.5 rounded w-fit">User: {appt.userId}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)]
                        ${appt.status === 'Completed' ? 'bg-green-200 text-green-800' : 'bg-yellow-100 text-yellow-700'}`}>
                        {appt.status || "Pending"}
                      </div>

                      {(appt.status === "Pending" || !appt.status) && (
                        <button
                          onClick={() => handleComplete(appt.id)}
                          className="px-8 py-2.5 bg-emerald-500 text-white font-black text-xs uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-emerald-400 hover:translate-y-0.5 transition-all"
                        >
                          Mark Done
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `.custom-scrollbar::-webkit-scrollbar { width: 6px; } .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(56, 189, 248, 0.1); border-radius: 20px; }`}} />
    </AuthLayout>
  );
}

// مكون NavItem الداخلي لضمان تطابق الشكل
function NavItem({ icon, label, active = false, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-5 px-6 py-4 rounded-2xl font-black cursor-pointer transition-all 
      ${active ? 'bg-sky-500/10 text-sky-400 border-2 border-sky-400/20 shadow-lg shadow-sky-500/5' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-sm uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}