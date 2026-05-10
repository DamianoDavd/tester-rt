import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  Crown,
  Image as ImageIcon,
  Info,
  ExternalLink,
  MoreVertical,
  Users, 
  Clock, 
  CheckCircle, 
  Megaphone, 
  Bell, 
  Settings, 
  LogOut, 
  Search, 
  Plus, 
  FileText,
  Copy,
  LayoutDashboard,
  ClipboardCheck,
  Calendar,
  Wallet,
  X,
  User,
  Filter,
  Download,
  Printer,
  Menu,
  Building2,
  Trash2,
  AlertCircle,
  MessageCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- DUMMY DATA ---
const PENDING_WARGA = [
  { id: 1, name: "Budi Santoso", initials: "BS", docs: ["KTP", "KK"], date: "12 Mei 2026" },
  { id: 2, name: "Siti Aminah", initials: "SA", docs: ["KTP", "KK"], date: "11 Mei 2026" },
  { id: 3, name: "Dewi Lestari", initials: "DL", docs: ["KTP", "KK"], date: "10 Mei 2026" },
];

const ANNOUNCEMENTS = [
  { id: 1, tag: "Penting", title: "Rapat Kerja Bakti", content: "Diharapkan seluruh warga hadir untuk persiapan HUT RI...", date: "12 Mei 2026" },
  { id: 2, tag: "Info", title: "Pemadaman Listrik", content: "Informasi dari PLN akan ada pemeliharaan gardu pada jam 10:00...", date: "10 Mei 2026" },
  { id: 3, tag: "Kegiatan", title: "Posyandu Balita", content: "Kegiatan rutin posyandu balita di Balai RT jam 08:00...", date: "09 Mei 2026" },
];

const WARGA_LIST = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  name: i % 3 === 0 ? "Budi Santoso" : i % 3 === 1 ? "Siti Aminah" : "Dewi Lestari",
  email: `warga${i + 1}@email.com`,
  phone: "0812-3456-7890",
  status: i < 5 ? "Approved" : i < 10 ? "Pending" : "Rejected",
  joined: "12 Mei 2026"
}));

// --- COMPONENTS ---

const AdminNavbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuItems = ["Dashboard", "Warga", "Verifikasi", "Pengumuman", "Iuran", "Poster", "Laporan", "Pengaturan"];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-xl shadow-sm z-[100] px-4 md:px-8 py-3 md:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-xl md:text-2xl font-black tracking-tighter text-blue-600 uppercase cursor-pointer" onClick={() => navigate("/")}>RUKUNRT®</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center bg-blue-50/50 rounded-full p-1 backdrop-blur-sm">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === item ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "text-blue-400 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          <div className="hidden md:flex items-center space-x-3 text-blue-400">
             <button className="p-2 hover:bg-blue-50 hover:text-blue-600 rounded-full transition-all"><Bell size={18} /></button>
             <button className="p-2 hover:bg-blue-50 hover:text-blue-600 rounded-full transition-all"><Settings size={18} /></button>
          </div>
          <div className="flex items-center space-x-3 pl-2 md:pl-4 border-l border-blue-50 md:border-blue-100">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-100 font-black text-xs">
              AD
            </div>
            <button 
              onClick={() => navigate("/login")}
              className="p-2 text-neutral-300 hover:text-red-500 transition-colors md:block hidden"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
            <button className="lg:hidden p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-all shadow-sm bg-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-[70px] left-4 right-4 bg-white rounded-3xl lg:hidden p-3 space-y-1 shadow-2xl border border-blue-50 z-[110]"
          >
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => { setActiveTab(item); setIsMenuOpen(false); }}
                className={`w-full text-left px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${
                  activeTab === item ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "text-blue-400 hover:bg-blue-50"
                }`}
              >
                {item}
              </button>
            ))}
            <div className="h-px bg-blue-50 mx-4 my-2" />
            <button 
              onClick={() => navigate("/login")}
              className="w-full text-left px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest text-red-400 hover:bg-red-50 hover:text-red-600 transition-all flex items-center space-x-3"
            >
              <LogOut size={16} />
              <span>Keluar Sesi</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- PAGES ---

function DashboardView({ setActiveTab }: { setActiveTab: (t: string) => void }) {
  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-3xl font-black text-neutral-800 tracking-tight leading-none uppercase">Selamat Datang,<br className="sm:hidden" /> Admin RT 👋</h2>
          <p className="text-[10px] md:text-xs font-bold text-neutral-400 uppercase tracking-widest mt-2 block italic opacity-60">/ Pantau perkembangan lingkungan hari ini</p>
        </div>
        <div className="flex w-full lg:w-auto bg-blue-600 text-white rounded-2xl p-1 shadow-lg shadow-blue-100 overflow-x-auto whitespace-nowrap scrollbar-hide">
           <span className="px-3 md:px-4 py-1.5 text-[9px] md:text-[10px] font-black uppercase tracking-widest border-r border-white/20">000 Warga</span>
           <span className="px-3 md:px-4 py-1.5 text-[9px] md:text-[10px] font-black uppercase tracking-widest border-r border-white/20">000 Pending</span>
           <span className="px-3 md:px-4 py-1.5 text-[9px] md:text-[10px] font-black uppercase tracking-widest">000 Iuran Lunas</span>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { icon: <Users />, label: "Total Warga RT", val: "000", sub: "000 aktif bulan ini", color: "blue" },
          { icon: <Clock />, label: "Menunggu Verifikasi", val: "000", sub: "perlu ditindak segera", color: "orange" },
          { icon: <CheckCircle />, label: "Iuran Terkumpul", val: "Rp 000.000", sub: "bulan ini", color: "green" },
          { icon: <Megaphone />, label: "Pengumuman Aktif", val: "000", sub: "000 baru minggu ini", color: "purple" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-xl transition-all group">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
              stat.color === 'blue' ? 'bg-blue-50 text-blue-600' : 
              stat.color === 'orange' ? 'bg-orange-50 text-orange-600' :
              stat.color === 'green' ? 'bg-green-50 text-green-600' : 'bg-purple-50 text-purple-600'
            }`}>
              {stat.icon}
            </div>
            <p className="text-[9px] md:text-[10px] font-black uppercase text-neutral-400 tracking-widest mb-1">{stat.label}</p>
            <h4 className="text-xl md:text-2xl font-black text-neutral-800 mb-1">{stat.val}</h4>
            <p className="text-[9px] md:text-[10px] text-neutral-400 font-bold uppercase tracking-tight">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* POSTER SECTION */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
           <h3 className="text-[13px] font-semibold text-neutral-800">Poster Aktif</h3>
           <button 
             onClick={() => setActiveTab("Poster")}
             className="text-[13px] font-medium text-indigo-600 hover:opacity-70 transition-colors"
           >
             Kelola →
           </button>
        </div>
        
        <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-hide snap-x">
           {/* SLOT 01: LOCKED */}
           <div className="min-w-[160px] h-[200px] bg-[#6366F1] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200 cursor-default">
              <div className="flex justify-between items-start mb-2">
                 <span className="text-[10px] font-bold text-white/60">01</span>
                 <Crown size={16} className="text-white" />
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                 <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white mb-2">
                    <Crown size={20} />
                 </div>
              </div>
              <div className="flex justify-between items-end">
                 <span className="text-[11px] font-bold text-white uppercase tracking-tight">RukunRT®</span>
                 <span className="text-[8px] font-bold text-white/80 uppercase">Permanen</span>
              </div>
           </div>

           {/* SLOT 02: FILLED */}
           <div className="min-w-[160px] h-[200px] bg-[#38B2AC] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
              <div className="flex justify-between items-start mb-2">
                 <span className="text-[10px] font-bold text-white/60">02</span>
                 <button className="text-white hover:text-white/70 transition-colors">
                    <MoreVertical size={16} />
                 </button>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                 <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-white">
                    <ImageIcon size={20} />
                 </div>
              </div>
              <div className="flex justify-between items-end">
                 <span className="text-[11px] font-bold text-white uppercase tracking-tight">Promo Kemerdekaan</span>
                 <span className="text-[8px] font-bold text-white/80 uppercase">124 KB</span>
              </div>
           </div>

           {/* SLOT 03: EMPTY */}
           <div 
             onClick={() => setActiveTab("Poster")}
             className="min-w-[160px] h-[200px] bg-white border-2 border-dashed border-[#CBD5E0] rounded-2xl flex flex-col items-center justify-center space-y-2 snap-start hover:bg-neutral-50 transition-all cursor-pointer group"
           >
              <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:scale-110 transition-transform">
                 <Plus size={24} />
              </div>
              <div className="text-center">
                 <span className="text-[10px] font-bold text-neutral-400 block tracking-tight">Tambah Poster</span>
                 <span className="text-[8px] font-medium text-neutral-300 block">800 × 1000 px</span>
              </div>
           </div>

           {/* SLOT 04: EMPTY */}
           <div 
             onClick={() => setActiveTab("Poster")}
             className="min-w-[160px] h-[200px] bg-white border-2 border-dashed border-[#CBD5E0] rounded-2xl flex flex-col items-center justify-center space-y-2 snap-start hover:bg-neutral-50 transition-all cursor-pointer group"
           >
              <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:scale-110 transition-transform">
                 <Plus size={24} />
              </div>
              <div className="text-center">
                 <span className="text-[10px] font-bold text-neutral-400 block tracking-tight">Tambah Poster</span>
                 <span className="text-[8px] font-medium text-neutral-300 block">800 × 1000 px</span>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: PROFIL RT */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-neutral-100 text-center flex flex-col items-center">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4 shadow-inner">
             <Building2 size={32} className="md:w-10 md:h-10" />
          </div>
          <h3 className="text-lg md:text-xl font-black text-neutral-800">RT 05 RW 03</h3>
          <p className="text-[10px] md:text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Kel. Sukamaju, Kec. Sumbersari</p>
          <p className="text-[10px] md:text-xs font-bold text-neutral-400 uppercase tracking-widest mb-6">Kota Jember</p>
          
          <div className="w-full h-px bg-neutral-100 mb-6" />
          
          <div className="space-y-4 w-full">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-2xl border border-blue-100">
               <div className="text-left">
                  <p className="text-[8px] font-black text-blue-400 uppercase tracking-widest">Kode RT</p>
                  <p className="text-xs font-black text-blue-700">RT05-EV55P</p>
               </div>
               <button className="p-2 text-blue-600 hover:bg-blue-200 rounded-xl transition-colors"><Copy size={14} /></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
               <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
                  <p className="text-xs font-black text-neutral-800 uppercase">000</p>
                  <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">Warga</p>
               </div>
               <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
                  <p className="text-xs font-black text-neutral-800 uppercase">000</p>
                  <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">KK</p>
               </div>
            </div>
            <button className="w-full py-3.5 md:py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">Bagikan Akses</button>
          </div>
        </div>

        {/* MIDDLE: VERIFIKASI TERBARU */}
        <div className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xs font-black uppercase tracking-widest text-neutral-800">Antrian Verifikasi</h3>
             <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[9px] font-black uppercase tracking-widest">000 Baru</span>
          </div>
          
          <div className="mb-6">
             <div className="flex justify-between text-[9px] font-black text-neutral-300 uppercase tracking-widest mb-2">
                <span>Progress</span>
                <span>33%</span>
             </div>
             <div className="w-full h-1.5 bg-neutral-50 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-1/3" />
             </div>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] scrollbar-hide">
             {PENDING_WARGA.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-2xl border border-neutral-100 group hover:border-blue-200 transition-colors">
                   <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-blue-600 font-black text-[10px] shadow-sm">{p.initials}</div>
                      <div className="text-left">
                         <p className="text-xs font-black text-neutral-800">{p.name}</p>
                         <p className="text-[8px] text-neutral-400 font-bold uppercase tracking-widest">KTP & KK Siap</p>
                      </div>
                   </div>
                   <div className="flex items-center space-x-1.5">
                      <button className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-xl shadow-md hover:scale-105 transition-all"><CheckCircle size={14} /></button>
                      <button className="w-8 h-8 flex items-center justify-center bg-white border border-neutral-200 text-neutral-300 hover:text-red-500 rounded-xl transition-all"><X size={14} /></button>
                   </div>
                </div>
             ))}
          </div>
          
          <div className="text-center mt-6 pt-4 border-t border-neutral-50">
             <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:tracking-[0.2em] transition-all">Kelola Verifikasi →</button>
          </div>
        </div>

        {/* RIGHT: AKTIVITAS HARI INI */}
        <div className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xs font-black uppercase tracking-widest text-neutral-800">Checklist Harian</h3>
             <span className="text-blue-600 font-black text-[10px] tracking-widest">00%</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-50 rounded-full overflow-hidden mb-6 md:mb-8">
             <div className="h-full bg-green-500 w-3/4" />
          </div>

          <div className="space-y-4 md:space-y-6 flex-1">
             {[
               { label: "Warga baru mendaftar — 000", done: true },
               { label: "Pengumuman dikirim — 000", done: true },
               { label: "Iuran masuk — 000", done: true },
               { label: "Verifikasi pending — 000", done: false },
               { label: "Laporan bulanan — belum", done: false },
             ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-left group cursor-pointer">
                   <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${item.done ? 'bg-blue-600 text-white' : 'bg-neutral-50 text-neutral-200 border border-neutral-100 group-hover:border-blue-200'}`}>
                      <CheckCircle size={12} />
                   </div>
                   <span className={`text-[10px] md:text-[11px] font-bold uppercase tracking-tight ${item.done ? 'text-neutral-800' : 'text-neutral-300'}`}>{item.label}</span>
                </div>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* BOTTOM LEFT: KALENDER KEGIATAN */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-neutral-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-neutral-800">Kalender Kegiatan</h3>
            <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-xl transition-all"><Plus size={18} /></button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8">
             <div className="p-4 bg-blue-50 rounded-3xl border border-blue-100 shrink-0 mx-auto md:mx-0">
                {/* Dummy Calendar Mockup */}
                <div className="grid grid-cols-7 gap-2 text-center text-[8px] font-black text-blue-300 uppercase mb-4">
                   {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                   {Array.from({ length: 31 }, (_, i) => (
                      <div key={i} className={`w-7 h-7 flex items-center justify-center text-[10px] font-bold rounded-xl relative ${i + 1 === 12 ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'text-blue-900/40 hover:bg-white hover:text-blue-600 cursor-pointer transition-colors'}`}>
                         {i + 1}
                         {[5, 12, 24].includes(i + 1) && <div className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${i + 1 === 12 ? 'bg-white' : 'bg-blue-400'}`} />}
                      </div>
                   ))}
                </div>
             </div>

             <div className="flex-1 space-y-4 text-left">
                {[
                  { title: "Kerja Bakti Masal", date: "MINGGU, 12 MEI", color: "blue" },
                  { title: "Posyandu Mawar", date: "SELASA, 14 MEI", color: "green" },
                  { title: "Rapat Bulanan RT", date: "SABTU, 18 MEI", color: "orange" },
                ].map((ev, i) => (
                  <div key={i} className="flex items-center space-x-4 group cursor-pointer p-3 rounded-2xl hover:bg-neutral-50 transition-all border border-transparent hover:border-neutral-100">
                     <div className={`w-2 h-10 rounded-full shadow-sm ${ev.color === 'blue' ? 'bg-blue-500' : ev.color === 'green' ? 'bg-green-500' : 'bg-orange-500'}`} />
                     <div>
                        <p className="text-xs font-black text-neutral-800 uppercase group-hover:text-blue-600 transition-colors tracking-tight">{ev.title}</p>
                        <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-[0.2em]">{ev.date}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* BOTTOM RIGHT: IURAN BULAN INI */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-neutral-100 flex flex-col">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xs font-black uppercase tracking-widest text-neutral-800">Rekap Kas RT</h3>
              <button className="text-[10px] font-black text-blue-600 uppercase hover:underline tracking-widest">Detail Kas →</button>
           </div>
           
           <div className="flex flex-col md:flex-row items-center justify-around gap-6 md:gap-8 flex-1">
              <div className="h-[150px] w-[150px] md:h-[180px] md:w-[180px] relative">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie 
                        data={[{ val: 75, color: '#3B82F6' }, { val: 25, color: '#F3F4F6' }]} 
                        innerRadius={50} 
                        outerRadius={70} 
                        dataKey="val" 
                        stroke="none"
                        paddingAngle={5}
                      >
                         {[0,1].map((_, i) => <Cell key={i} fill={i === 0 ? '#3B82F6' : '#F1F5F9'} />)}
                      </Pie>
                   </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                   <p className="text-xl md:text-2xl font-black text-blue-600 leading-none">75%</p>
                   <p className="text-[8px] font-black text-neutral-300 uppercase mt-1 tracking-widest">Lunas</p>
                </div>
              </div>

              <div className="space-y-3 w-full max-w-[200px]">
                 <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex justify-between items-center shadow-sm">
                    <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Sudah Bayar</p>
                    <p className="text-xs font-black text-blue-900">45 KK</p>
                 </div>
                 <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100 flex justify-between items-center">
                    <p className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">Belum Bayar</p>
                    <p className="text-xs font-black text-neutral-400">15 KK</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function WargaView() {
  const [selectedWarga, setSelectedWarga] = useState<any | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);
  const [bulkConfirm, setBulkConfirm] = useState(false);

  const toggleSelectAll = () => {
    if (selectedIds.length === WARGA_LIST.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(WARGA_LIST.map(w => w.id));
    }
  };

  const toggleSelectRow = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkDelete = () => {
    // Logic to delete selectedIds
    console.log("Deleting:", selectedIds);
    setShowBulkDeleteModal(false);
    setSelectedIds([]);
    setBulkConfirm(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <h2 className="text-2xl font-bold text-neutral-800">Daftar Warga</h2>
        <div className="flex bg-white px-6 py-2 rounded-full border border-neutral-100 shadow-sm transition-all focus-within:ring-2 focus-within:ring-blue-100 w-full md:w-auto">
          <Search size={18} className="text-neutral-300 mr-3" />
          <input type="text" placeholder="Cari nama atau email..." className="bg-transparent text-xs font-bold w-full md:w-64 outline-none text-neutral-800 placeholder:text-neutral-300" />
        </div>
      </div>

      {/* BULK ACTION BAR */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="sticky top-20 z-50 bg-white border border-blue-100 p-4 rounded-2xl shadow-2xl flex items-center justify-between"
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-black text-xs">
                {selectedIds.length}
              </div>
              <p className="text-[10px] md:text-sm font-black text-neutral-800 uppercase tracking-widest">Warga Terpilih</p>
            </div>
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => setSelectedIds([])}
                className="text-[10px] font-black text-neutral-400 uppercase tracking-widest hover:text-black transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={() => setShowBulkDeleteModal(true)}
                className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100 hover:bg-red-600 transition-all"
              >
                <Trash2 size={14} />
                <span>Hapus Terpilih</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl shadow-md border border-neutral-100 overflow-hidden text-left">
        <div className="p-4 border-b border-neutral-50 flex space-x-2">
           {["Semua", "Approved", "Pending", "Rejected"].map(filter => (
              <button key={filter} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'Semua' ? 'bg-blue-600 text-white shadow-md' : 'bg-neutral-50 text-neutral-400 hover:text-blue-600'}`}>{filter}</button>
           ))}
        </div>

        <div className="overflow-x-auto text-left">
           <table className="w-full text-left">
             <thead className="text-left">
               <tr className="bg-neutral-50/50 text-left border-b border-neutral-100">
                 <th className="px-6 py-4 text-left w-12">
                   <input 
                    type="checkbox" 
                    checked={selectedIds.length === WARGA_LIST.length && WARGA_LIST.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                   />
                 </th>
                 <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">No</th>
                 <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Profil</th>
                 <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Kontak</th>
                 <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Status</th>
                 <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Bergabung</th>
                 <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-right">Aksi</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-neutral-50 text-left">
                {WARGA_LIST.map((w, i) => (
                  <tr 
                    key={w.id} 
                    className={`hover:bg-blue-50/20 transition-all text-left ${selectedIds.includes(w.id) ? 'bg-red-50/30' : ''}`}
                  >
                    <td className="px-6 py-4 text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedIds.includes(w.id)}
                        onChange={() => toggleSelectRow(w.id)}
                        className={`w-4 h-4 rounded border-gray-300 focus:ring-blue-500 cursor-pointer ${selectedIds.includes(w.id) ? 'accent-red-500' : 'text-blue-600'}`}
                      />
                    </td>
                    <td className="px-6 py-4 text-xs font-bold text-neutral-400">{(i + 1).toString().padStart(2, '0')}</td>
                    <td className="px-6 py-4">
                       <div className="flex items-center space-x-3 text-left">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-[10px]">
                            {w.name.charAt(0)}
                          </div>
                          <span className="text-xs font-bold text-neutral-800">{w.name}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                       <p className="text-xs font-bold text-neutral-800">{w.email}</p>
                       <p className="text-[10px] text-neutral-400 font-medium">{w.phone}</p>
                    </td>
                    <td className="px-6 py-4 text-left">
                       <span className={`px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                         w.status === 'Approved' ? 'bg-green-50 text-green-600' :
                         w.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                       }`}>
                         {w.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-neutral-400">{w.joined}</td>
                    <td className="px-6 py-4 text-right">
                       <button 
                         onClick={() => setSelectedWarga(w)}
                         className="px-4 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:shadow-lg transition-all"
                       >
                         Detail
                       </button>
                    </td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>
      </div>

      {/* BULK DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {showBulkDeleteModal && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowBulkDeleteModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl space-y-8 text-center"
            >
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-red-500 shadow-inner">
                  <AlertCircle size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-neutral-800 uppercase tracking-tight">Hapus Warga Terpilih?</h3>
                  <p className="text-[11px] font-bold text-neutral-400 leading-relaxed uppercase tracking-widest">
                    <span className="text-red-500">{selectedIds.length} warga</span> akan dihapus dan tidak bisa mengakses portal RT ini lagi.
                  </p>
                </div>
              </div>

              <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 flex items-center space-x-3 cursor-pointer" onClick={() => setBulkConfirm(!bulkConfirm)}>
                <input 
                  type="checkbox" 
                  checked={bulkConfirm}
                  onChange={() => setBulkConfirm(!bulkConfirm)}
                  className="w-4 h-4 rounded border-red-300 text-red-500 focus:ring-red-500 cursor-pointer"
                />
                <span className="text-[10px] font-black text-red-800 uppercase tracking-tighter text-left">
                  Saya mengerti tindakan ini tidak dapat dibatalkan
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  disabled={!bulkConfirm}
                  onClick={handleBulkDelete}
                  className={`flex-1 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    bulkConfirm ? 'bg-red-500 text-white shadow-xl shadow-red-100 hover:bg-red-600' : 'bg-neutral-100 text-neutral-300 cursor-not-allowed'
                  }`}
                >
                  Ya, Hapus
                </button>
                <button 
                  onClick={() => setShowBulkDeleteModal(false)}
                  className="flex-1 py-4 border-2 border-neutral-100 text-neutral-400 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-neutral-50 transition-all font-bold"
                >
                  Batal
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DETAIL MODAL */}
      <AnimatePresence>
        {selectedWarga && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm"
               onClick={() => setSelectedWarga(null)}
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }} 
               animate={{ scale: 1, opacity: 1 }} 
               exit={{ scale: 0.9, opacity: 0 }}
               className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row text-left"
             >
                <div className="md:w-1/3 bg-blue-600 p-8 flex flex-col items-center justify-center text-center">
                   <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/30 p-1 mb-6">
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-blue-600 font-black text-3xl">
                        {selectedWarga.name.charAt(0)}
                      </div>
                   </div>
                   <h3 className="text-xl font-black text-white capitalize">{selectedWarga.name}</h3>
                   <span className="mt-2 px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase text-white tracking-widest">{selectedWarga.status}</span>
                </div>
                
                <div className="flex-1 p-8 space-y-8 text-left">
                   <div className="flex justify-between items-center text-left">
                      <h4 className="text-sm font-black uppercase text-neutral-800 tracking-widest border-b-2 border-blue-600 pb-2">Informasi Warga</h4>
                      <button onClick={() => setSelectedWarga(null)} className="text-neutral-300 hover:text-neutral-800"><X size={20} /></button>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-x-8 gap-y-6 text-left">
                      <div className="text-left">
                         <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest mb-1">NIK</p>
                         <p className="text-xs font-bold text-neutral-800">0000000000000000</p>
                      </div>
                      <div className="text-left">
                         <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest mb-1">Email</p>
                         <p className="text-xs font-bold text-neutral-800">{selectedWarga.email}</p>
                      </div>
                      <div className="text-left">
                         <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest mb-1">No. HP</p>
                         <p className="text-xs font-bold text-neutral-800">{selectedWarga.phone}</p>
                      </div>
                      <div className="text-left">
                         <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest mb-1">Alamat</p>
                         <p className="text-xs font-bold text-neutral-800">Cluster Damai Block B-0{selectedWarga.id}</p>
                      </div>
                   </div>

                   <div className="space-y-3 text-left">
                      <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest">Dokumen Pendukung</p>
                      <div className="grid grid-cols-2 gap-4 text-left">
                         <div className="aspect-[1.5/1] bg-neutral-50 rounded-2xl border border-dashed border-neutral-200 flex items-center justify-center p-2 text-left">
                            <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">KTP Prevew</span>
                         </div>
                         <div className="aspect-[1.5/1] bg-neutral-50 rounded-2xl border border-dashed border-neutral-200 flex items-center justify-center p-2 text-left">
                            <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">KK Preview</span>
                         </div>
                      </div>
                   </div>

                   <div className="flex gap-4 pt-4 text-left">
                      <button className="flex-1 py-4 bg-green-500 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-green-600 transition-colors">Approve</button>
                      <button className="flex-1 py-4 border border-red-200 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-50 transition-colors">Tolak</button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VerifikasiView() {
  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <div className="flex items-center space-x-3 md:space-x-4">
        <h2 className="text-xl md:text-2xl font-black text-neutral-800 tracking-tight">Antrian Verifikasi</h2>
        <span className="px-3 md:px-4 py-1.5 bg-orange-600 text-white rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-orange-100">000 Pending</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
         {Array.from({ length: 6 }).map((_, i) => (
            <motion.div 
               key={i}
               whileHover={{ y: -5 }}
               className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-neutral-100 relative group transition-all hover:shadow-2xl text-left"
            >
               <div className="flex flex-col items-center text-center space-y-4 mb-6 md:mb-8">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-black text-lg md:text-xl shadow-inner uppercase">BS</div>
                  <div className="text-left">
                     <h3 className="text-base md:text-lg font-black text-neutral-800">Budi Santoso {i + 1}</h3>
                     <p className="text-[9px] md:text-[10px] font-bold text-neutral-400 uppercase tracking-[0.1em]">Mendaftar: 12 Mei 2026</p>
                  </div>
               </div>

               <div className="mb-6 md:mb-8 p-3 md:p-4 bg-blue-50 rounded-2xl border border-blue-100 flex justify-between items-center">
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Wilayah</p>
                    <p className="text-[10px] md:text-xs font-black text-blue-700">RT 05 / RW 03</p>
               </div>

               <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                  <div className="p-3 md:p-4 bg-neutral-50 rounded-2xl border border-dashed border-neutral-200 text-center flex flex-col items-center justify-center">
                     <FileText size={16} className="text-neutral-300 mb-1" />
                     <span className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-[0.1em]">KTP</span>
                  </div>
                  <div className="p-3 md:p-4 bg-neutral-50 rounded-2xl border border-dashed border-neutral-200 text-center flex flex-col items-center justify-center">
                     <FileText size={16} className="text-neutral-300 mb-1" />
                     <span className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-[0.1em]">KK</span>
                  </div>
               </div>

               <div className="flex gap-3">
                  <button className="flex-1 py-3.5 md:py-4 bg-green-500 text-white rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-green-100/50 flex items-center justify-center space-x-2">
                     <span>Setuju</span>
                  </button>
                  <button className="flex-1 py-3.5 md:py-4 border-2 border-red-50 text-red-500 rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-red-50 transition-all">
                     Tolak
                  </button>
               </div>
            </motion.div>
         ))}
      </div>
    </div>
  );
}

function PengumumanView() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <h2 className="text-2xl font-bold text-neutral-800 text-black">Pusat Pengumuman</h2>
        <button 
           onClick={() => setShowModal(true)}
           className="flex items-center space-x-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-blue-200 hover:scale-105 transition-transform"
        >
          <Plus size={18} />
          <span>Buat Pengumuman</span>
        </button>
      </div>

      <div className="space-y-6 text-left">
         {ANNOUNCEMENTS.map((a) => (
           <motion.div 
             key={a.id}
             whileHover={{ x: 5 }}
             className="bg-white p-8 rounded-[2rem] shadow-md border border-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group text-left"
           >
              <div className="flex flex-col md:flex-row gap-8 items-start text-left">
                 <div className={`p-6 rounded-3xl flex items-center justify-center ${
                   a.tag === 'Penting' ? 'bg-red-50 text-red-500' :
                   a.tag === 'Info' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'
                 }`}>
                   <Megaphone size={24} />
                 </div>
                 <div className="text-left">
                    <div className="flex items-center space-x-3 mb-2 text-left">
                       <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                         a.tag === 'Penting' ? 'bg-red-100 text-red-600' :
                         a.tag === 'Info' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                       }`}>{a.tag}</span>
                       <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{a.date}</span>
                    </div>
                    <h3 className="text-lg font-black text-neutral-800 mb-2 group-hover:text-blue-600 transition-colors">{a.title}</h3>
                    <p className="text-xs text-neutral-500 font-medium max-w-2xl leading-relaxed">{a.content}</p>
                 </div>
              </div>

              <div className="flex items-center space-x-2 text-left">
                 <button className="px-6 py-2 bg-neutral-50 text-neutral-400 rounded-xl text-[10px] font-black uppercase hover:bg-blue-50 hover:text-blue-600 transition-all">Edit</button>
                 <button className="px-6 py-2 bg-neutral-50 text-neutral-400 rounded-xl text-[10px] font-black uppercase hover:bg-red-50 hover:text-red-500 transition-all">Hapus</button>
              </div>
           </motion.div>
         ))}
      </div>

      {/* CREATE MODAL */}
      <AnimatePresence>
         {showModal && (
           <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-md"
                onClick={() => setShowModal(false)}
              />
              <motion.div 
                initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
                className="relative bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl space-y-10 text-left"
              >
                 <div className="flex justify-between items-center text-left">
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-neutral-800">Dashboard Pengumuman</h3>
                    <button onClick={() => setShowModal(false)} className="text-neutral-300 hover:text-neutral-800 transition-colors"><X size={28} /></button>
                 </div>

                 <div className="space-y-8 text-left">
                    <div className="space-y-2 text-left">
                       <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest pl-2">Judul Pengumuman</label>
                       <input type="text" placeholder="Masukkan judul..." className="w-full bg-neutral-50 border-none rounded-2xl p-5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-100 text-neutral-800 placeholder:text-neutral-300" />
                    </div>

                    <div className="space-y-2 text-left">
                       <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest pl-2">Kategori</label>
                       <select className="w-full bg-neutral-50 border-none rounded-2xl p-5 text-xs font-bold outline-none appearance-none cursor-pointer text-neutral-800">
                          <option>Penting</option>
                          <option>Informasi</option>
                          <option>Kegiatan</option>
                       </select>
                    </div>

                    <div className="space-y-2 text-left">
                       <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest pl-2">Isi Pengumuman</label>
                       <textarea rows={4} placeholder="Tulis rincian pengumuman yang ingin disampaikan..." className="w-full bg-neutral-50 border-none rounded-2xl p-5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-100 text-neutral-800 resize-none placeholder:text-neutral-300" />
                    </div>

                    <div className="pt-4 text-left">
                       <button className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black uppercase text-xs tracking-[0.3em] shadow-xl shadow-blue-200 hover:scale-[1.02] active:scale-[0.98] transition-all">Publikasi</button>
                    </div>
                 </div>
              </motion.div>
           </div>
         )}
      </AnimatePresence>
    </div>
  );
}

function IuranView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <h2 className="text-2xl font-bold text-neutral-800 text-black">Kelola Iuran</h2>
        <button className="flex items-center space-x-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-blue-200 hover:scale-105 transition-transform">
          <Plus size={18} />
          <span>Catat Pembayaran</span>
        </button>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
         <div className="bg-blue-600 p-8 rounded-[2rem] text-white shadow-xl shadow-blue-100 text-left">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Total Terkumpul</p>
            <h4 className="text-3xl font-black leading-none">Rp 000.000</h4>
         </div>
         <div className="bg-white p-8 rounded-[2rem] border border-neutral-100 shadow-sm text-left">
            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2">Sudah Bayar</p>
            <h4 className="text-3xl font-black text-green-500 leading-none">000 KK</h4>
         </div>
         <div className="bg-white p-8 rounded-[2rem] border border-neutral-100 shadow-sm text-left">
            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2">Belum Bayar</p>
            <h4 className="text-3xl font-black text-red-500 leading-none">000 KK</h4>
         </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-md border border-white overflow-hidden text-left">
         <div className="overflow-x-auto text-left">
           <table className="w-full text-left">
             <thead className="text-left">
               <tr className="bg-neutral-50/50 text-left">
                 <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">No</th>
                 <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Nama KK</th>
                 <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Alamat</th>
                 <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Status</th>
                 <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Jumlah</th>
                 <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-left">Tanggal</th>
                 <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-neutral-400">Aksi</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-neutral-50 text-left">
                {Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="hover:bg-neutral-50/50 transition-colors text-left">
                    <td className="px-8 py-5 text-xs font-bold text-neutral-400">{(i + 1).toString().padStart(2, '0')}</td>
                    <td className="px-8 py-5 text-xs font-black text-neutral-800">Nama KK Contoh {i + 1}</td>
                    <td className="px-8 py-5 text-xs font-medium text-neutral-400">Blok A-0{i + 1}</td>
                    <td className="px-8 py-5 text-left">
                       <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] ${i % 2 === 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                         {i % 2 === 0 ? 'Lunas' : 'Belum'}
                       </span>
                    </td>
                    <td className="px-8 py-5 text-xs font-black text-neutral-800">Rp 000.000</td>
                    <td className="px-8 py-5 text-xs font-medium text-neutral-400">00 Mei 2026</td>
                    <td className="px-8 py-5 text-right">
                       <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-md hover:scale-105 transition-all">Tandai Lunas</button>
                    </td>
                  </tr>
                ))}
             </tbody>
           </table>
         </div>
      </div>
    </div>
  );
}

function PosterView({ setActiveTab }: { setActiveTab: (t: string) => void }) {
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setActiveTab("Dashboard")}
          className="p-2.5 bg-white rounded-xl border border-neutral-100 text-neutral-400 hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm group"
        >
          <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-neutral-800 tracking-tight uppercase leading-none">Kelola Poster</h2>
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">/ Kembali ke Dashboard</p>
        </div>
      </div>

      {/* INFO CARD */}
      <div className="bg-[#EEF2FF] border border-[#C7D2FE] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start space-x-4">
           <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Info size={20} />
           </div>
           <div>
              <h4 className="text-[15px] font-bold text-indigo-900 mb-1">Panduan Ukuran Poster</h4>
              <p className="text-sm text-indigo-700/80 leading-relaxed font-medium">
                 Desain poster kamu di Canva dengan ukuran <span className="font-bold">800 × 1000 px (rasio 4:5)</span>, format JPG atau PNG, maksimal 2MB.
              </p>
           </div>
        </div>
        <a 
          href="https://canva.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-2.5 border-2 border-indigo-600 text-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all flex items-center space-x-2 whitespace-nowrap"
        >
          <span>Buka Canva</span>
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl">
        {/* CARD 01: LOCKED */}
        <div className="w-[160px] h-[200px] bg-[#6366F1] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-white/60">01</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <Crown size={40} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-white uppercase tracking-tight">RukunRT®</span>
            <span className="text-[8px] font-bold text-white/80 uppercase">Permanen</span>
          </div>
        </div>

        {/* CARD 02: FILLED */}
        <div className="w-[160px] h-[200px] bg-[#38B2AC] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-white/60">02</span>
            <div className="relative group/menu">
              <button className="text-white hover:text-white/70 transition-colors">
                <MoreVertical size={16} />
              </button>
              <div className="absolute right-0 top-6 w-32 bg-white rounded-xl shadow-xl border border-neutral-100 hidden group-hover/menu:block z-20 py-1">
                 {["Ganti Gambar", "Ubah Judul", "Hapus"].map((opt) => (
                    <button 
                      key={opt} 
                      onClick={() => {
                        if (opt === "Ganti Gambar" || opt === "Ubah Judul") {
                          setShowUploadModal(true);
                        }
                      }}
                      className={`w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors ${opt === 'Hapus' ? 'text-red-500 hover:bg-red-50' : 'text-neutral-600 hover:bg-neutral-50'}`}
                    >
                       {opt}
                    </button>
                 ))}
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <ImageIcon size={40} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-white uppercase tracking-tight">Promo Kemerdekaan</span>
            <span className="text-[8px] font-bold text-white/80 uppercase">124 KB</span>
          </div>
        </div>

        {/* SLOT 03: EMPTY */}
        <div 
          onClick={() => setShowUploadModal(true)}
          className="w-[160px] h-[200px] bg-white border-2 border-dashed border-[#CBD5E0] rounded-2xl flex flex-col items-center justify-center space-y-2 snap-start hover:bg-neutral-50 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:scale-110 transition-transform">
            <Plus size={24} />
          </div>
          <div className="text-center">
            <h4 className="text-[10px] font-bold text-neutral-400 block tracking-tight">Tambah Poster</h4>
            <p className="text-[8px] font-medium text-neutral-300 block">800 × 1000 px</p>
          </div>
        </div>

        {/* SLOT 04: EMPTY */}
        <div 
          onClick={() => setShowUploadModal(true)}
          className="w-[160px] h-[200px] bg-white border-2 border-dashed border-[#CBD5E0] rounded-2xl flex flex-col items-center justify-center space-y-2 snap-start hover:bg-neutral-50 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:scale-110 transition-transform">
            <Plus size={24} />
          </div>
          <div className="text-center">
            <h4 className="text-[10px] font-bold text-neutral-400 block tracking-tight">Tambah Poster</h4>
            <p className="text-[8px] font-medium text-neutral-300 block">800 × 1000 px</p>
          </div>
        </div>
      </div>

      {/* UPLOAD MODAL */}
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
                    <div>
                       <h3 className="text-xl font-black uppercase tracking-tighter text-neutral-800">Tambah Poster Baru</h3>
                    </div>
                    <button onClick={() => setShowUploadModal(false)} className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-300 hover:text-red-500 transition-colors"><X size={20} /></button>
                 </div>

                 <div className="space-y-6">
                    <div className="aspect-[2/1] bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-200 flex flex-col items-center justify-center space-y-3 group cursor-pointer hover:border-indigo-500 transition-all relative overflow-hidden">
                       <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                          <ImageIcon size={24} />
                       </div>
                       <div className="text-center">
                          <p className="text-[11px] font-bold text-neutral-600">Klik atau drag foto poster kamu</p>
                          <p className="text-[9px] font-medium text-neutral-400 mt-1 uppercase tracking-widest">📐 800 × 1000 px (4:5) · JPG atau PNG · Maks. 2MB</p>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-center space-x-3">
                          <div className="shrink-0 text-amber-600"><Info size={16} /></div>
                          <p className="text-[10px] font-bold text-amber-800 uppercase tracking-tight leading-relaxed">⚠️ Ukuran tidak sesuai, poster mungkin terpotong</p>
                       </div>
                       <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center space-x-3">
                          <div className="shrink-0 text-red-600"><X size={16} /></div>
                          <p className="text-[10px] font-bold text-red-800 uppercase tracking-tight leading-relaxed">❌ File terlalu besar, maksimal 2MB</p>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em] ml-2">Judul Poster</label>
                       <input 
                        type="text" 
                        placeholder="Contoh: Pengumuman Kerja Bakti" 
                        className="w-full bg-neutral-50 rounded-2xl px-6 py-4 text-xs font-bold border border-neutral-100 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 transition-all"
                       />
                    </div>

                    <div className="flex gap-4 pt-4">
                       <button className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Simpan Poster</button>
                       <button 
                        onClick={() => setShowUploadModal(false)}
                        className="flex-1 py-4 border-2 border-neutral-100 text-neutral-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-neutral-50 transition-all"
                       >
                         Batal
                       </button>
                    </div>
                 </div>
              </motion.div>
           </div>
         )}
      </AnimatePresence>
    </div>
  );
}

function LaporanView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <h2 className="text-2xl font-bold text-neutral-800">Laporan Bulanan</h2>
        <div className="flex items-center space-x-3 w-full md:w-auto text-left">
           <select className="bg-white border border-neutral-100 rounded-2xl px-4 py-3 text-xs font-bold outline-none cursor-pointer text-neutral-800">
             <option>Mei</option>
             <option>April</option>
           </select>
           <select className="bg-white border border-neutral-100 rounded-2xl px-4 py-3 text-xs font-bold outline-none cursor-pointer text-neutral-800">
             <option>2026</option>
             <option>2025</option>
           </select>
           <button className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-blue-100">Generate</button>
        </div>
      </div>

      <div className="bg-white p-12 rounded-[3.5rem] shadow-md border border-white text-left">
         <div className="flex flex-col md:flex-row justify-between items-start border-b-2 border-neutral-50 pb-12 mb-12 gap-8 text-left">
            <div className="space-y-2 text-left">
               <h3 className="text-4xl font-black text-neutral-800 text-black border-black">MEI 2026</h3>
               <p className="text-xs font-bold text-neutral-300 uppercase tracking-[0.3em] font-black">Laporan Operasional RT 05</p>
            </div>
            <div className="flex items-center space-x-3 text-left">
               <button className="flex items-center space-x-2 px-6 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-100">
                  <Download size={16} />
                  <span>Download PDF</span>
               </button>
               <button className="flex items-center space-x-2 px-6 py-4 border-2 border-blue-100 text-blue-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-colors">
                  <Printer size={16} />
                  <span>Cetak</span>
               </button>
            </div>
         </div>

         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-left">
            {[
              { label: "Total Warga", val: "000" },
              { label: "Warga Baru", val: "000" },
              { label: "Iuran Masuk", val: "Rp 000.0k" },
              { label: "Kegiatan", val: "000 Agenda" },
            ].map((stat, i) => (
               <div key={i} className="text-left">
                  <p className="text-[10px] font-black text-neutral-300 uppercase tracking-widest mb-2 text-left">{stat.label}</p>
                  <p className="text-2xl font-black text-neutral-800 text-left">{stat.val}</p>
               </div>
            ))}
         </div>

         <div className="space-y-8 text-left">
            <h4 className="text-sm font-black uppercase text-neutral-800 tracking-widest">Trend Iuran Mingguan</h4>
            <div className="h-[350px] w-full text-left">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Minggu 1', val: 400 },
                    { name: 'Minggu 2', val: 700 },
                    { name: 'Minggu 3', val: 200 },
                    { name: 'Minggu 4', val: 500 },
                  ]}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F9FAFB" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#D1D5DB', fontWeight: 'bold' }} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#D1D5DB', fontWeight: 'bold' }} />
                     <Tooltip 
                       cursor={{ fill: '#F9FAFB' }}
                       contentStyle={{ borderRadius: '24px', border: 'none', padding: '16px', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }}
                     />
                     <Bar dataKey="val" fill="#3B82F6" radius={[12, 12, 0, 0]} barSize={40} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
}

export function AdminRTDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [waNumber, setWaNumber] = useState("6287794528713");

  return (
    <div className="min-h-screen bg-[#F0F5FF] pt-24 pb-20 px-4 md:px-8 font-sans selection:bg-blue-600 selection:text-white">
      <AdminNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto">
        {activeTab === "Dashboard" && <DashboardView setActiveTab={setActiveTab} />}
        {activeTab === "Warga" && <WargaView />}
        {activeTab === "Verifikasi" && <VerifikasiView />}
        {activeTab === "Pengumuman" && <PengumumanView />}
        {activeTab === "Iuran" && <IuranView />}
        {activeTab === "Poster" && <PosterView setActiveTab={setActiveTab} />}
        {activeTab === "Laporan" && <LaporanView />}
        {activeTab === "Pengaturan" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
            <h2 className="text-2xl font-bold text-neutral-800">Pengaturan RT</h2>
            
            <div className="max-w-2xl bg-white p-8 rounded-[2.5rem] border border-neutral-100 shadow-sm space-y-6">
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <MessageCircle size={20} />
                </div>
                <h3 className="text-lg font-black text-neutral-800 uppercase tracking-tight">Informasi Kontak RT</h3>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest ml-2">Nomor WhatsApp Admin</label>
                <input 
                  type="text" 
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  placeholder="628xxxxxxxxxx" 
                  className="w-full bg-neutral-50 rounded-2xl px-6 py-4 text-sm font-bold border border-neutral-100 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 transition-all font-mono"
                />
                <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest ml-2 leading-relaxed">
                  Nomor ini akan ditampilkan ke warga yang membutuhkan bantuan. Format: 628xxxxxxxxxx
                </p>
              </div>

              <button className="px-10 py-4 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
                Simpan
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-20 border-t border-blue-100 py-10 flex flex-col items-center space-y-4">
         <span className="text-xl font-black tracking-tighter text-blue-100 uppercase select-none">RUKUNRT® PORTAL ADMIN</span>
         <p className="text-[10px] font-bold text-blue-200 uppercase tracking-[0.5em]">Tingkat Rukun Tetangga 05 / RW 03</p>
      </footer>
    </div>
  );
}
