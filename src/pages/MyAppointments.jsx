import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { services } from "../data/services";

export default function MyAppointments() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("beatcare_user") || "null");
    } catch { return null; }
  }, []);

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState({ show: false, id: null });

  useEffect(() => {
    if (!user) {
      navigate("/login", { state: { from: location.pathname }, replace: true });
    }
  }, [user, navigate, location.pathname]);

  const [appointments, setAppointments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("beatcare_appointments") || "[]");
    } catch { return []; }
  });
  
  const [filter, setFilter] = useState("all");
  const myId = user?.id || user?.email || "unknown";

  const formatDate = (dateStr) => {
    if (!dateStr) return "Date";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  const myAppointments = useMemo(() => {
    const mine = appointments
      .filter((a) => String(a.userId) === String(myId))
      .filter((a) => (a.status || "Pending") !== "Cancelled");

    const filtered = filter === "all" 
      ? mine 
      : mine.filter((a) => (a.status || "Pending").toLowerCase() === filter);

    return filtered.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [appointments, myId, filter]);

  const handleLogoutConfirm = () => {
    localStorage.removeItem("beatcare_user");
    localStorage.removeItem("beatcare_admin_session");
    navigate("/login", { replace: true });
  };

  const confirmCancel = () => {
    const next = appointments.map((a) => a.id === showConfirm.id ? { ...a, status: "Cancelled" } : a);
    setAppointments(next);
    localStorage.setItem("beatcare_appointments", JSON.stringify(next));
    setShowConfirm({ show: false, id: null });
  };

  function setRating(id, value) {
    const next = appointments.map((a) => a.id === id ? { ...a, rating: value } : a);
    setAppointments(next);
    localStorage.setItem("beatcare_appointments", JSON.stringify(next));
  }

  if (!user) return null;

  return (
    <AuthLayout>
      {/* ✅ Book New Service Button (Top Left Exterior) */}
      <div className="absolute top-4 left-4 z-[100]">
        <button
          onClick={() => navigate("/services")}
          className="flex items-center gap-2 px-6 py-2 bg-emerald-600/10 border border-emerald-500/30 
                     text-emerald-400 font-bold text-xs uppercase tracking-[0.2em] rounded-full
                     hover:bg-emerald-600 hover:text-white transition-all duration-300 shadow-2xl backdrop-blur-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Book New Service
        </button>
      </div>

      {/* ✅ Logout Button (Top Right Exterior) */}
      <div className="absolute top-4 right-4 z-[100]">
        <button
          onClick={() => setShowLogoutModal(true)}
          className="flex items-center gap-2 px-6 py-2 bg-red-600/10 border border-red-500/30 
                     text-red-400 font-bold text-xs uppercase tracking-[0.2em] rounded-full
                     hover:bg-red-600 hover:text-white transition-all duration-300 shadow-2xl backdrop-blur-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
          Logout
        </button>
      </div>

      {/* ✅ Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)} />
          <div className="relative bg-[#121418] border-2 border-white/10 p-8 rounded-[2rem] max-w-sm w-full shadow-[0_30px_100px_rgba(0,0,0,0.8)] text-center">
            <h2 className="text-xl font-black uppercase tracking-tight text-white mb-2">Logout Request</h2>
            <p className="text-gray-400 text-sm font-medium mb-8">Are you sure you want to end your session?</p>
            <div className="flex gap-4">
              <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Cancel</button>
              <button onClick={handleLogoutConfirm} className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-500 shadow-lg shadow-red-600/20 transition-all">Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="w-full h-[calc(100vh-60px)] flex flex-col items-center overflow-hidden px-4">
        
        <div className="mt-8 mb-6 text-center shrink-0">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            My <span className="text-sky-400">Appointments</span>
          </h1>
          <p className="text-xl text-white/60 mt-1 font-medium">Manage Your Grooming Books</p>
        </div>

        <div className="w-full max-w-6xl mb-8 rounded-[2.5rem] border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden">
          
          <div className="p-6 md:p-8 pb-4 shrink-0 border-b border-white/5">
            <div className="flex justify-start">
              <div className="inline-flex bg-white/5 p-1 rounded-2xl border border-white/5">
                <FilterPill active={filter === "all"} onClick={() => setFilter("all")} label="All" />
                <FilterPill active={filter === "pending"} onClick={() => setFilter("pending")} label="Pending" />
                <FilterPill active={filter === "completed"} onClick={() => setFilter("completed")} label="Completed" />
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scroll">
            <div className="grid gap-6">
              {myAppointments.length === 0 ? (
                <div className="py-20 text-center text-white/40 italic">No appointments found.</div>
              ) : (
                myAppointments.map((a) => {
                  const status = (a.status || "Pending").toLowerCase();
                  const isComp = status === "completed";
                  const serviceInfo = services.find(s => String(s.id) === String(a.serviceId));

                  return (
                    <div key={a.id} className="relative group rounded-3xl border border-white/5 bg-white/5 p-6 hover:bg-white/10 transition-all">
                      <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="w-full md:w-32 h-28 shrink-0">
                          <img src={serviceInfo?.image || "/placeholder.png"} alt="" className="w-full h-full object-cover rounded-2xl shadow-xl border border-white/10" />
                        </div>
                        <div className="flex-1 w-full text-center md:text-left">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                              <h3 className="text-2xl font-bold text-white tracking-tight">{a.serviceName}</h3>
                              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-1 text-lg text-white/50">
                                <span>{formatDate(a.date)}</span>
                                <span className="text-sky-500 font-bold">- {a.time}</span>
                              </div>
                            </div>
                            <div className="text-2xl font-black text-sky-400">${a.price || a.cost}</div>
                          </div>
                          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-between gap-4 pt-4 border-t border-white/5">
                            <div className="flex items-center gap-4">
                               <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${isComp ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                                 {status}
                               </span>
                               {isComp && <StarRating value={Number(a.rating || 0)} onChange={(v) => setRating(a.id, v)} />}
                            </div>
                            {!isComp && (
                              <button onClick={() => setShowConfirm({ show: true, id: a.id })} className="bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-2 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all text-xs uppercase">
                                 Cancel Appointment
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Cancellation Modal */}
      {showConfirm.show && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowConfirm({ show: false, id: null })} />
          <div className="relative bg-[#121418] border-2 border-white/10 p-8 rounded-[2rem] max-w-sm w-full shadow-[0_30px_100px_rgba(0,0,0,0.8)] text-center">
            <h2 className="text-xl font-black uppercase tracking-tight text-white mb-2">Cancel Booking?</h2>
            <p className="text-gray-400 text-sm font-medium mb-8">This action cannot be undone. Are you sure?</p>
            <div className="flex gap-4">
              <button onClick={() => setShowConfirm({ show: false, id: null })} className="flex-1 py-3 rounded-xl border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Keep it</button>
              <button onClick={confirmCancel} className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-500 shadow-lg shadow-red-600/20 transition-all">Confirm</button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: rgba(56, 189, 248, 0.3); border-radius: 10px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(56, 189, 248, 0.6); }
      `}} />
    </AuthLayout>
  );
}

// ... باقي المكونات (FilterPill, StarRating) لم تتغير
function FilterPill({ active, label, onClick }) {
  return (
    <button onClick={onClick} className={`px-6 py-2 rounded-xl font-bold text-xs transition-all ${active ? "bg-sky-500 text-white shadow-lg" : "text-white/40 hover:text-white"}`}>
      {label}
    </button>
  );
}

function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} onClick={() => onChange(s)} className={`text-lg transition-colors ${s <= value ? "text-yellow-400" : "text-white/10"}`}>★</button>
      ))}
    </div>
  );
}