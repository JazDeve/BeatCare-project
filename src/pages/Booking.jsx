import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { services } from "../data/services";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const TIMES = [
  "10:00", "10:30", "11:00", "11:30", "12:00", 
  "12:30", "13:00", "13:30", "14:00", "14:30", 
  "15:00", "15:30", "16:00", "16:30", "17:00",
];

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch { return fallback; }
}

function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function pad2(n) { return String(n).padStart(2, "0"); }
function toYMD(dateObj) { return `${dateObj.getFullYear()}-${pad2(dateObj.getMonth() + 1)}-${pad2(dateObj.getDate())}`; }
function addMonths(dateObj, delta) { const d = new Date(dateObj); d.setMonth(d.getMonth() + delta); return d; }

function getCalendarGrid(monthDate) {
  const y = monthDate.getFullYear(), m = monthDate.getMonth();
  const first = new Date(y, m, 1), last = new Date(y, m + 1, 0);
  const startWeekday = first.getDay(), daysInMonth = last.getDate();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(y, m, day));
  while (cells.length < 35) cells.push(null); 
  return cells;
}
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Booking() {
  const navigate = useNavigate();
  const { serviceId } = useParams();
  const userNow = useMemo(() => readJSON("beatcare_user", null), []);

  // حالة التحكم في نافذة تسجيل الخروج
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (!userNow) navigate("/login", { state: { from: "/services" }, replace: true });
  }, [userNow, navigate]);

  const [selectedServiceId, setSelectedServiceId] = useState(() => {
    if (serviceId) return String(serviceId);
    return services.length > 0 ? String(services[0].id) : "";
  });

  useEffect(() => {
    if (serviceId) setSelectedServiceId(String(serviceId));
  }, [serviceId]);

  const selectedService = useMemo(() => 
    services.find((s) => String(s.id) === String(selectedServiceId)), 
    [selectedServiceId]
  );

  const today = useMemo(() => startOfDay(new Date()), []);
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [date, setDate] = useState(""); 
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  const bookedTimesForDate = useMemo(() => {
    if (!date) return new Set();
    const all = readJSON("beatcare_appointments", []);
    return new Set(all.filter((a) => a.date === date && a.status !== "Cancelled").map((a) => a.time));
  }, [date]);

  const availableTimes = useMemo(() => date ? TIMES.filter((t) => !bookedTimesForDate.has(t)) : [], [date, bookedTimesForDate]);
  const calendarCells = useMemo(() => getCalendarGrid(visibleMonth), [visibleMonth]);

  const handleLogoutConfirm = () => {
    localStorage.removeItem("beatcare_user");
    localStorage.removeItem("beatcare_admin_session");
    navigate("/login", { replace: true });
  };

  const handleConfirm = () => {
    if (!selectedService || !date || !time) return setError("Please select both date and time.");
    const current = readJSON("beatcare_appointments", []);
    const newApp = { 
        id: crypto.randomUUID(), 
        userId: userNow.id, 
        serviceId: String(selectedService.id), 
        serviceName: selectedService.name, 
        price: selectedService.price, 
        date, time, 
        status: "Pending", 
        createdAt: new Date().toISOString() 
    };
    localStorage.setItem("beatcare_appointments", JSON.stringify([...current, newApp]));
    navigate("/my-appointments");
  };

  if (!userNow) return null;

  return (
    <AuthLayout>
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

      {/* ✅ Styled Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)} />
          <div className="relative bg-[#121418] border-2 border-white/10 p-8 rounded-[2rem] max-w-sm w-full shadow-[0_30px_100px_rgba(0,0,0,0.8)] text-center">
            <div className="w-16 h-16 bg-red-500/10 border-2 border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-red-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <h2 className="text-xl font-black uppercase tracking-tight text-white mb-2">Logout Request</h2>
            <p className="text-gray-400 text-sm font-medium mb-8">Are you sure you want to end your current session?</p>
            <div className="flex gap-4">
              <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Cancel</button>
              <button onClick={handleLogoutConfirm} className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-500 shadow-lg shadow-red-600/20 transition-all">Logout</button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url('/bg Landing.png')" }} />
      <div className="fixed inset-0 -z-10 bg-black/65" />

      <div className="relative z-10 w-full min-h-[calc(100vh-60px)] flex flex-col justify-center items-center px-4 overflow-hidden py-10">
        
        <div className="text-center text-white mb-6">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg tracking-tight">
            Book an <span className="text-sky-400">Appointment</span>
          </h1>
        </div>

        <div className="w-full max-w-5xl bg-black/45 border border-white/10 rounded-[2rem] p-8 backdrop-blur-lg shadow-2xl">
          {/* Service Selector */}
          <div className="mb-6">
            <label className="text-sm font-bold text-sky-400 uppercase ml-1">Selected Service</label>
            <div className="relative mt-2">
              <select
                value={selectedServiceId}
                onChange={(e) => { setSelectedServiceId(e.target.value); setError(""); }}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white text-2xl outline-none focus:border-sky-500 transition-all font-semibold appearance-none cursor-pointer"
              >
                {services.map((s) => (
                  <option key={s.id} value={String(s.id)} className="bg-slate-900 text-white">
                    {s.name} — ${s.price}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-sky-400">
                <svg className="h-6 w-6 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Calendar */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-sky-400 uppercase ml-1">Select Date</label>
              <div className="bg-black/30 border border-white/5 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <button onClick={() => setVisibleMonth(m => addMonths(m, -1))} className="p-2 hover:bg-white/10 rounded-full transition text-white disabled:opacity-20"><ChevronLeftIcon /></button>
                  <span className="text-lg font-bold text-white tracking-widest">{visibleMonth.toLocaleString("en-US", { month: "long", year: "numeric" })}</span>
                  <button onClick={() => setVisibleMonth(m => addMonths(m, 1))} className="p-2 hover:bg-white/10 rounded-full transition text-white"><ChevronRightIcon /></button>
                </div>
                <div className="grid grid-cols-7 gap-2 text-xs font-black text-sky-500 text-center mb-2 uppercase">
                  {WEEKDAYS.map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {calendarCells.map((dayObj, idx) => {
                    const past = dayObj && startOfDay(dayObj) < today;
                    const selected = dayObj && toYMD(dayObj) === date;
                    return (
                      <button
                        key={idx}
                        disabled={!dayObj || past}
                        onClick={() => { setDate(toYMD(dayObj)); setTime(""); }}
                        className={`h-11 rounded-xl text-lg font-bold transition-all ${
                          !dayObj ? "" : past ? "text-white/10 cursor-not-allowed" : selected ? "bg-sky-500 text-white shadow-lg scale-110" : "text-white hover:bg-sky-500/20"
                        }`}
                      >
                        {dayObj?.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-sky-400 uppercase ml-1">Select Time</label>
              <div className="bg-black/30 border border-white/5 rounded-2xl p-5 min-h-[260px]">
                {!date ? (
                  <div className="flex items-center justify-center h-full text-white/30 text-lg italic text-center">Please pick a date first</div>
                ) : (
                  <div className="grid grid-cols-3 gap-3">
                    {availableTimes.map((t) => (
                      <button
                        key={t}
                        onClick={() => { setTime(t); setError(""); }}
                        className={`py-3 rounded-xl text-md font-bold transition-all ${time === t ? "bg-sky-500 text-white shadow-md scale-105" : "bg-white/5 text-white/80 hover:bg-white/10"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            {error && <p className="text-center text-red-400 font-semibold mb-4 animate-bounce">{error}</p>}
            <button
              onClick={handleConfirm}
              className="w-full py-5 rounded-2xl font-black text-2xl text-white tracking-wide
                         bg-gradient-to-b from-sky-400 to-sky-700 
                         hover:from-sky-300 hover:to-sky-600 
                         active:scale-[0.98] transition-all shadow-2xl shadow-sky-900/40"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}