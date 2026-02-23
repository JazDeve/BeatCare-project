import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { services } from "../data/services";

export default function Services() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const confirmLogout = () => {
    localStorage.removeItem("beatcare_user");
    localStorage.removeItem("beatcare_admin_session");
    navigate("/login", { replace: true });
  };

  return (
    <AuthLayout>
      {/* ✅ Logout Button */}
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

      {/* ✅ Custom Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)} />
          
          {/* Modal Content */}
          <div className="relative bg-[#121418] border-2 border-white/10 p-8 rounded-[2rem] max-w-sm w-full shadow-[0_30px_100px_rgba(0,0,0,0.8)] text-center">
            <div className="w-16 h-16 bg-red-500/10 border-2 border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-red-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            
            <h2 className="text-xl font-black uppercase tracking-tight text-white mb-2">Logout Request</h2>
            <p className="text-gray-400 text-sm font-medium mb-8">Are you sure you want to end your current session?</p>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-3 rounded-xl border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={confirmLogout}
                className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-500 shadow-lg shadow-red-600/20 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative -mx-6 mt-16 min-h-[85vh] text-white overflow-hidden flex flex-col rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('/images/bg Landing.png')" }} />
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-10 flex flex-col flex-1 justify-around">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic leading-tight">
              Our <span className="text-sky-400">Grooming Services</span>
            </h1>
            <p className="text-gray-300 mt-2 text-base font-medium opacity-90">Expert Care for the Modern Gentleman</p>
            <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-sky-500 to-transparent mx-auto mt-3 shadow-[0_0_15px_rgba(14,165,233,0.5)]"></div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full px-4 mt-8">
            {services.map((service) => (
              <div key={service.id} className="group relative h-[30vh] min-h-[200px] rounded-2xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.7)] border border-white/10 transition-all duration-500 ease-out hover:scale-105 hover:border-[#B8860B]/50 hover:z-20 hover:shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
                <img src={service.image} alt={service.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent opacity-95" />
                <div className="relative p-5 flex flex-col justify-end h-full">
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-base md:text-lg font-bold tracking-wider uppercase truncate group-hover:text-[#B8860B] transition-colors duration-300 pr-2">{service.name}</h3>
                    <div className="flex items-center">
                       <span className="text-sky-400 text-xl md:text-2xl font-normal not-italic">${service.price}</span>
                    </div>
                  </div>
                  <button onClick={() => navigate(`/booking/${service.id}`)} className="w-full py-3 rounded-xl bg-gradient-to-b from-sky-400 to-sky-700 text-white font-bold text-sm tracking-widest uppercase hover:from-sky-300 active:scale-95 transition-all duration-300 shadow-md">
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}