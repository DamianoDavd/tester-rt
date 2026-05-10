import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  Users2, 
  BarChart3, 
  Settings, 
  LogOut, 
  Search, 
  Bell,
  Menu,
  Image as ImageIcon,
  Crown,
  Plus,
  Info,
  MoreVertical,
  X
} from "lucide-react";

import { SidebarLink } from "./DashboardComponents";
import { DashboardMainView } from "./DashboardMainView";
import { KelolaRTView, TambahRTFormView, EditRTFormView } from "./RTComponents";
import { KelolaAdminRTView, EditAdminFormView } from "./AdminComponents";
import { StatistikView, PengaturanView, ManageRTDetailView } from "./Views";

function PosterView({ setActiveTab }: { setActiveTab: (t: string) => void }) {
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setActiveTab("Dashboard")}
          className="p-2.5 bg-white rounded-xl border border-neutral-100 text-neutral-400 hover:text-indigo-600 transition-all shadow-sm group"
        >
          <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-black tracking-tight uppercase leading-none">Manajemen Poster Sistem</h2>
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">/ Kembali ke Dashboard</p>
        </div>
      </div>

      {/* SECTION 1: POSTER SISTEM */}
      <section className="space-y-4">
         <h3 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em]">Poster Sistem (Slot 01)</h3>
         <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white p-8 rounded-[2.5rem] border border-white shadow-xl shadow-black/[0.02]">
            <div className="w-[200px] h-[240px] bg-[#6366F1] rounded-2xl p-6 flex flex-col relative shadow-2xl hover:scale-[1.02] transition-transform duration-300 group">
               <div className="flex justify-between items-start mb-2">
                  <span className="text-[12px] font-bold text-white/60">01</span>
                  <div className="relative group/menu">
                    <button className="text-white hover:text-white/70 transition-colors">
                      <MoreVertical size={20} />
                    </button>
                    <div className="absolute left-0 top-8 w-40 bg-white rounded-xl shadow-2xl border border-neutral-100 hidden group-hover/menu:block z-20 py-2">
                       <button 
                        onClick={() => setShowUploadModal(true)}
                        className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-widest text-neutral-600 hover:bg-neutral-50 transition-colors"
                       >
                          Ganti Gambar
                       </button>
                    </div>
                  </div>
               </div>
               <div className="flex-1 flex flex-col items-center justify-center">
                  <Crown size={60} className="text-white" />
               </div>
               <div className="flex flex-col">
                  <span className="text-sm font-black text-white uppercase tracking-tight">RukunRT®</span>
               </div>
            </div>

            <div className="flex-1 space-y-6">
               <div className="space-y-2">
                  <p className="text-sm text-neutral-500 font-medium leading-relaxed max-w-md">
                     Poster ini tampil di seluruh dashboard Admin RT dan Warga di semua RT. 
                     Gunakan slot ini untuk branding sistem atau pengumuman global.
                  </p>
               </div>
               <button 
                onClick={() => setShowUploadModal(true)}
                className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
               >
                  Ganti Poster Sistem
               </button>
            </div>
         </div>
      </section>

      {/* SECTION 2: POSTER RT */}
      <section className="space-y-4">
         <div className="flex justify-between items-center">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-[0.2em]">Poster dari Admin RT</h3>
            <select className="bg-white border border-neutral-100 rounded-xl px-4 py-2 text-[10px] font-bold uppercase tracking-widest outline-none cursor-pointer focus:ring-2 focus:ring-black/5">
               <option>Semua RT</option>
               <option>RT 01</option>
               <option>RT 02</option>
               <option>RT 05</option>
            </select>
         </div>

         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[
              { id: '01', slot: '02', color: '#38B2AC', title: 'Promo Kemerdekaan', rt: 'RT 05', icon: <ImageIcon size={40} /> },
              { id: '02', slot: '03', color: '#3B82F6', title: 'HUT RI ke-80', rt: 'RT 02', icon: <ImageIcon size={40} /> },
              { id: '03', slot: '04', color: '#F59E0B', title: 'Kerja Bakti', rt: 'RT 03', icon: <ImageIcon size={40} /> },
            ].map((p) => (
              <div key={p.id} className="w-[160px] h-[200px] rounded-2xl p-4 flex flex-col relative shadow-lg hover:scale-[1.04] transition-transform duration-200" style={{ backgroundColor: p.color }}>
                 <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-white/60">{p.slot}</span>
                    <div className="relative group/menu">
                      <button className="text-white hover:text-white/70 transition-colors">
                        <MoreVertical size={16} />
                      </button>
                      <div className="absolute right-0 top-6 w-32 bg-white rounded-xl shadow-xl border border-neutral-100 hidden group-hover/menu:block z-20 py-1">
                         <button className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors">
                            Hapus
                         </button>
                      </div>
                    </div>
                 </div>
                 <div className="flex-1 flex flex-col items-center justify-center text-white">
                    {p.icon}
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[11px] font-black text-white uppercase tracking-tight truncate mb-1">{p.title}</span>
                    <span className="text-[8px] font-bold text-white/80 uppercase px-2 py-0.5 bg-black/10 rounded-full w-fit">{p.rt}</span>
                 </div>
              </div>
            ))}

            {/* EMPTY SLOT FOR RT */}
            <div className="w-[160px] h-[200px] border-2 border-dashed border-neutral-200 rounded-2xl flex flex-col items-center justify-center space-y-3 bg-neutral-50/50">
               <div className="text-neutral-200 flex flex-col items-center">
                  <ImageIcon size={48} className="opacity-20 mb-2" />
                  <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-300">Belum Ada Poster</p>
               </div>
            </div>
         </div>
      </section>

      {/* UPLOAD MODAL (SAME AS ADMIN RT) */}
      <AnimatePresence>
         {showUploadModal && (
           <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
                onClick={() => setShowUploadModal(false)}
              />
              <motion.div 
                initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
                className="relative bg-white w-full max-w-xl rounded-[2.5rem] p-10 shadow-2xl space-y-8 text-left overflow-hidden"
              >
                 <div className="flex justify-between items-center">
                    <h3 className="text-xl font-black uppercase tracking-tighter text-neutral-800">Ganti Poster Sistem</h3>
                    <button onClick={() => setShowUploadModal(false)} className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-300 hover:text-red-500 transition-colors"><X size={20} /></button>
                 </div>

                 <div className="space-y-6">
                    <div className="aspect-[2/1] bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-200 flex flex-col items-center justify-center space-y-3 group cursor-pointer hover:border-indigo-500 transition-all relative overflow-hidden">
                       <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                          <ImageIcon size={24} />
                       </div>
                       <div className="text-center">
                          <p className="text-[11px] font-bold text-neutral-600">Klik atau drag foto poster sistem</p>
                          <p className="text-[9px] font-medium text-neutral-400 mt-1 uppercase tracking-widest">📐 800 × 1000 px (4:5) · JPG atau PNG · Maks. 2MB</p>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-center space-x-3">
                          <div className="shrink-0 text-amber-600"><Info size={16} /></div>
                          <p className="text-[10px] font-bold text-amber-800 uppercase tracking-tight leading-relaxed">⚠️ Ukuran tidak sesuai, poster mungkin terpotong</p>
                       </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                       <button className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Update Poster</button>
                       <button onClick={() => setShowUploadModal(false)} className="flex-1 py-4 border-2 border-neutral-100 text-neutral-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-neutral-50 transition-all">Batal</button>
                    </div>
                 </div>
              </motion.div>
           </div>
         )}
      </AnimatePresence>
    </div>
  );
}

export function SuperAdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedRT, setSelectedRT] = useState<string | null>(null);
  const [selectedRTData, setSelectedRTData] = useState<any | null>(null);
  const [selectedAdminData, setSelectedAdminData] = useState<any | null>(null);

  const tabs: { label: string; icon: ReactNode }[] = [
    { label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Kelola RT", icon: <Building2 size={20} /> },
    { label: "Kelola Admin RT", icon: <Users2 size={20} /> },
    { label: "Poster", icon: <ImageIcon size={20} /> },
    { label: "Statistik", icon: <BarChart3 size={20} /> },
    { label: "Pengaturan", icon: <Settings size={20} /> },
  ];

  const handleManageRT = (rtName: string) => {
    setSelectedRT(rtName);
    setActiveTab("Detail RT");
  };

  const handleEditRT = (rtData: any) => {
    setSelectedRTData(rtData);
    setActiveTab("Edit RT");
  };

  const handleEditAdmin = (adminData: any) => {
    setSelectedAdminData(adminData);
    setActiveTab("Edit Admin");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FF] flex">
      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[115] lg:hidden transition-opacity" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`w-72 bg-white border-r border-neutral-100 flex flex-col fixed lg:sticky inset-y-0 z-[120] shadow-[20px_0_40px_rgba(0,0,0,0.03)] transition-transform duration-500 ease-[0.16, 1, 0.3, 1] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-10">
          <div className="text-2xl font-black tracking-tighter uppercase mb-1 text-black cursor-pointer" onClick={() => navigate("/")}>RUKUNRT®</div>
          <p className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em] opacity-50">/ Super Admin Panel</p>
        </div>

        <nav className="flex-1 px-6 py-4 space-y-2">
          {tabs.map((tab) => (
            <SidebarLink 
              key={tab.label}
              icon={tab.icon} 
              label={tab.label} 
              active={activeTab === tab.label} 
              onClick={() => {
                setActiveTab(tab.label);
                setSelectedRT(null);
                setSelectedAdminData(null);
                setIsSidebarOpen(false);
              }}
            />
          ))}
        </nav>

        <div className="p-8 border-t border-neutral-50 text-left">
          <div className="flex items-center space-x-4 mb-8 text-left bg-neutral-50 p-4 rounded-3xl border border-neutral-100/50">
            <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center font-black text-xs shadow-lg shadow-black/20">SA</div>
            <div>
              <p className="text-xs font-black text-black uppercase tracking-tight">Super Admin</p>
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest opacity-60">HQ Station</p>
            </div>
          </div>
          <button 
            onClick={() => navigate("/login")}
            className="flex items-center space-x-3 text-neutral-300 hover:text-red-500 transition-all w-full p-4 text-[10px] font-black uppercase tracking-[0.2em] text-left hover:bg-red-50 rounded-2xl"
          >
            <LogOut size={16} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-x-hidden">
        {/* HEADER */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-12 gap-6">
          <div className="flex items-center space-x-5">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-3 bg-white rounded-2xl shadow-xl shadow-black/5 text-neutral-500 lg:hidden border border-neutral-50"
            >
              <Menu size={22} />
            </button>
            <div className="text-left">
              <h1 className="text-2xl md:text-4xl font-black text-black tracking-tight uppercase leading-none">Status Laporan 👋</h1>
              <p className="text-[10px] md:text-xs text-neutral-400 font-bold uppercase tracking-[0.2em] mt-2 opacity-60 italic">{selectedRT ? `/ Managing ${selectedRT}` : `/ ${activeTab} Overview`}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 md:space-x-4 w-full xl:w-auto">
            <div className="relative group flex-1 xl:flex-none">
              <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 group-focus-within:text-black transition-colors" />
              <input 
                type="text" 
                placeholder="Cari wilayan RT..." 
                className="pl-14 pr-6 py-4 bg-white rounded-2xl text-xs font-black w-full xl:w-72 focus:outline-none focus:ring-4 focus:ring-black/5 transition-all shadow-xl shadow-black/5 border border-transparent focus:border-black/10 text-black uppercase tracking-widest placeholder:text-neutral-200"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-neutral-400 hover:text-black transition-all shadow-xl shadow-black/5 border border-neutral-50 relative">
                <Bell size={20} />
                <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-neutral-200 border-2 border-white shadow-xl shadow-black/5 overflow-hidden hidden md:block group cursor-pointer hover:scale-105 transition-transform">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1760&auto=format&fit=crop" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {activeTab === "Dashboard" && <DashboardMainView setActiveTab={setActiveTab} onManageRT={handleManageRT} />}
        {activeTab === "Poster" && <PosterView setActiveTab={setActiveTab} />}
        {activeTab === "Kelola RT" && <KelolaRTView onManageRT={handleManageRT} onEditRT={handleEditRT} onAddRT={() => setActiveTab("Tambah RT")} />}
        {activeTab === "Kelola Admin RT" && <KelolaAdminRTView onEditAdmin={handleEditAdmin} />}
        {activeTab === "Statistik" && <StatistikView />}
        {activeTab === "Pengaturan" && <PengaturanView />}
        {activeTab === "Detail RT" && selectedRT && <ManageRTDetailView rtName={selectedRT} onBack={() => setActiveTab("Dashboard")} />}
        {activeTab === "Edit RT" && selectedRTData && <EditRTFormView rt={selectedRTData} onBack={() => setActiveTab("Kelola RT")} />}
        {activeTab === "Tambah RT" && <TambahRTFormView onBack={() => setActiveTab("Kelola RT")} />}
        {activeTab === "Edit Admin" && selectedAdminData && <EditAdminFormView admin={selectedAdminData} onBack={() => setActiveTab("Kelola Admin RT")} />}
      </main>
    </div>
  );
}
