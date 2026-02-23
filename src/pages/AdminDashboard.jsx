import React, { useMemo, useState, useEffect } from "react";
import { 
  DataGrid, 
  gridClasses, 
  useGridApiContext, 
  useGridSelector,
  gridPageSelector, 
  gridPageCountSelector 
} from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

// --- Helper Functions ---
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function toYMD(d) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}

// Custom Pagination Component
function CustomPagination() {
  const apiRef = useGridApiContext();
  const page = useGridSelector(apiRef, gridPageSelector);
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);

  return (
    <div className="flex items-center justify-between w-full px-8 py-3 bg-[#141921] border-t-2 border-black">
      <button 
        disabled={page === 0}
        onClick={() => apiRef.current.setPage(page - 1)}
        className="px-6 py-2 bg-[#888] text-black font-black rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 disabled:opacity-50 text-sm uppercase"
      >
        Prev
      </button>
      <div className="text-white font-black text-sm uppercase tracking-widest">
        Page <span className="text-sky-400 text-lg">{page + 1}</span> of {pageCount}
      </div>
      <button 
        disabled={page >= pageCount - 1}
        onClick={() => apiRef.current.setPage(page + 1)}
        className="px-6 py-2 bg-[#888] text-black font-black rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 disabled:opacity-50 text-sm uppercase"
      >
        Next
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // 🛡️ Security Guard (Matches Appointment Page)
  useEffect(() => {
    const isAdmin = localStorage.getItem("beatcare_admin_session") === "true";
    if (!isAdmin) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const { appointments, users } = useMemo(() => {
    const appts = readJSON("beatcare_appointments", []);
    const allUsers = readJSON("beatcare_users", []);
    return {
      appointments: appts.slice().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
      users: allUsers,
    };
  }, []);

  const stats = useMemo(() => {
    const todayYMD = toYMD(new Date());
    const todays = appointments.filter((a) => a.date === todayYMD && a.status !== "Cancelled");
    const clientsSet = new Set(appointments.map((a) => a.userId));
    const revenue = appointments.reduce((sum, a) => sum + Number(a.price || 0), 0);
    return { todaysCount: todays.length, totalClients: clientsSet.size, revenue, positivePct: 85 };
  }, [appointments]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments.filter((a) => {
      const user = users.find((u) => u.email === a.userId || u.id === a.userId);
      const fullName = user?.fullName || a.userId || "";
      return fullName.toLowerCase().includes(q);
    }).map((a) => {
      const user = users.find((u) => u.email === a.userId || u.id === a.userId);
      return { id: a.id, client: user?.fullName || a.userId, service: a.serviceName || "—", date: a.date, time: a.time, status: a.status || "Pending" };
    });
  }, [appointments, users, query]);

  const handleLogout = () => {
    localStorage.removeItem("beatcare_admin_session");
    navigate("/login", { replace: true });
  };

  return (
    <AuthLayout>
      <div className="flex h-screen w-full overflow-hidden bg-[#0a0c10] text-white font-sans">
        
        {/* --- Sidebar --- */}
        <aside className={`transition-all duration-300 border-r-2 border-black bg-[#121418] flex flex-col ${isSidebarOpen ? "w-72" : "w-0 opacity-0 invisible overflow-hidden"}`}>
          <div className="p-8">
            <h2 className="text-3xl font-black text-sky-400 tracking-tighter uppercase leading-none">BEAT CARE</h2>
          </div>
          <nav className="flex-1 px-4 space-y-3 mt-4">
            {/* Added onClick Navigations */}
            <NavItem icon="📊" label="DASHBOARD" active onClick={() => navigate("/admin")} />
            <NavItem icon="📅" label="APPOINTMENTS" onClick={() => navigate("/admin-appointments")} />
            <NavItem icon="👥" label="CLIENTS" onClick={() => {}} />
            <NavItem icon="⚙️" label="SETTINGS" onClick={() => {}} />
          </nav>
          
          <div className="p-8 border-t border-white/5">
             <button onClick={handleLogout} className="text-red-500 font-black text-lg uppercase tracking-[0.2em] hover:text-red-400 transition-colors w-full text-left">
               LOGOUT
             </button>
          </div>
        </aside>

        {/* --- Main Content --- */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="p-8 flex items-center gap-6">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-3 bg-white/5 rounded-xl border-2 border-white/10 text-2xl hover:bg-white/10">☰</button>
            <h1 className="text-4xl font-black uppercase tracking-tight">
              WELCOME BACK, <span className="text-sky-400">ADMIN!</span>
            </h1>
          </header>

          <main className="flex-grow px-8 pb-8 flex flex-col overflow-y-auto custom-scrollbar">
            {/* Stats Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
              <StatCard title="TODAY'S APPOINTMENTS" value={stats.todaysCount} icon="🗓️" trend="+2.5%" />
              <StatCard title="TOTAL CLIENTS" value={stats.totalClients} icon="👤" trend="+0.6%" />
              <StatCard title="REVENUE" value={`$${stats.revenue}`} icon="💰" trend="+2.7%" />
              <StatCard title="POSITIVE REVIEWS" value={`${stats.positivePct}%`} icon="📈" trend="+2.4%" />
            </div>

            <div className="grid gap-8 lg:grid-cols-3 flex-grow min-h-0">
              <div className="lg:col-span-2 flex flex-col min-h-[500px]">
                <div className="mb-6 flex justify-between items-center px-1">
                   <h3 className="font-black text-sm uppercase tracking-[0.25em] text-white/60">UPCOMING APPOINTMENTS</h3>
                   <input type="text" placeholder="SEARCH..." className="bg-white border-[3px] border-black px-6 py-2 rounded-full text-sm font-black text-black outline-none w-64 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:shadow-none transition-all" value={query} onChange={(e) => setQuery(e.target.value)} />
                </div>
                <div className="flex-grow admin-grid bg-white rounded-3xl overflow-hidden border-[4px] border-black shadow-[15px_15px_0px_0px_rgba(0,0,0,0.4)]">
                  <DataGrid
                    rows={filteredRows}
                    columns={[
                      { field: "client", headerName: "CUSTOMER", width: 190 },
                      { field: "service", headerName: "SERVICE", flex: 1 },
                      { field: "date", headerName: "DATE", width: 120 },
                      { field: "time", headerName: "TIME", width: 100 },
                      { field: "status", headerName: "STATUS", width: 130, align: 'center', renderCell: (p) => (
                        <div className={`w-24 py-1 border-2 border-black rounded-full text-[11px] font-black uppercase text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${p.value === 'Completed' ? 'bg-green-200 text-green-800' : p.value === 'Cancelled' ? 'bg-red-200 text-red-800' : 'bg-yellow-100 text-yellow-700'}`}>{p.value}</div>
                      )}
                    ]}
                    sx={wireframeGridStyles}
                    pageSizeOptions={[]}
                    slots={{ pagination: CustomPagination }}
                    initialState={{ pagination: { paginationModel: { pageSize: 7 } } }}
                  />
                </div>
              </div>

              {/* Reviews Section */}
              <div className="bg-[#121418] rounded-[2.5rem] p-8 border-2 border-white/5 flex flex-col h-full shadow-2xl">
                <h3 className="text-lg font-black mb-8 flex justify-between uppercase tracking-widest">
                  RECENT REVIEWS 
                  <span className="text-sky-400 text-xs cursor-pointer hover:underline" onClick={() => navigate("/admin-appointments")}>VIEW ALL</span>
                </h3>
                <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
                  {appointments.filter(a => a.rating > 0).slice(0, 5).map((rev) => {
                    const user = users.find(u => u.email === rev.userId || u.id === rev.userId);
                    return (
                      <div key={rev.id} className="flex gap-5 p-4 hover:bg-white/5 rounded-2xl transition-all border-2 border-transparent hover:border-white/10">
                        <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 font-black text-sm uppercase tracking-tighter border border-sky-400/20">{(user?.fullName || rev.userId).substring(0, 2)}</div>
                        <div className="flex-1">
                          <div className="flex justify-between font-black text-sm uppercase tracking-tight mb-1"><span>{user?.fullName || rev.userId}</span><span className="text-yellow-400">{"★".repeat(rev.rating)}</span></div>
                          <p className="text-xs text-white/50 leading-relaxed font-medium">"Great service, exactly what I expected from Beat Care!"</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 20px; }
        .admin-grid .MuiTablePagination-root { display: none !important; }
        .admin-grid .MuiDataGrid-columnSeparator { display: none !important; }
        .admin-grid .MuiDataGrid-cell:focus, .admin-grid .MuiDataGrid-columnHeader:focus { outline: none !important; }
      `}} />
    </AuthLayout>
  );
}

// Sub-components
function NavItem({ icon, label, active = false, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-5 px-6 py-4 rounded-2xl font-black cursor-pointer transition-all ${active ? 'bg-sky-500/10 text-sky-400 border-2 border-sky-400/20 shadow-lg' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-sm uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}

function StatCard({ title, value, icon, trend }) {
  return (
    <div className="bg-[#1a1c20]/70 p-6 rounded-3xl border-2 border-white/5 backdrop-blur-md flex items-center gap-5 shadow-2xl">
      <div className="w-14 h-14 bg-sky-500/10 rounded-2xl flex items-center justify-center text-3xl border-2 border-sky-500/20">{icon}</div>
      <div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-black tracking-tighter">{value}</span>
          <span className="text-green-400 text-xs font-black">{trend}</span>
        </div>
        <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.25em] mt-1">{title}</div>
      </div>
    </div>
  );
}

const wireframeGridStyles = {
  border: 'none',
  [`& .${gridClasses.columnHeaders}`]: { backgroundColor: '#fff', borderBottom: '4px solid #000', color: '#000' },
  [`& .${gridClasses.columnHeaderTitle}`]: { fontWeight: '900', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em' },
  [`& .${gridClasses.cell}`]: { borderBottom: '2px solid #f0f0f0', color: '#000', fontWeight: '900', fontSize: '14px' },
  [`& .${gridClasses.row}:hover`]: { backgroundColor: '#141921 !important', '& .MuiDataGrid-cell': { color: '#fff' } },
  [`& .${gridClasses.footerContainer}`]: { borderTop: 'none', backgroundColor: '#141921', minHeight: '65px' },
};