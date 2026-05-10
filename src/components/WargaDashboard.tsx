import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  Bell, 
  Calendar, 
  CreditCard, 
  User, 
  LogOut, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Info, 
  MessageCircle, 
  Wallet,
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  MapPin,
  ShieldCheck,
  Crown
} from "lucide-react";
import { useNavigate, Routes, Route, Link, useLocation } from "react-router-dom";

// --- DUMMY DATA ---

const POSTERS = [
  { id: 1, title: "RukunRT®", subtitle: "Portal Resmi Warga RT", type: "system", color: "bg-indigo-600", image: "https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=1470&auto=format&fit=crop" },
  { id: 2, title: "Promo Kemerdekaan", subtitle: "RT 05 · Agustus 2026", type: "admin", color: "bg-red-500", image: "https://images.unsplash.com/photo-1596422846543-b54652150118?q=80&w=2674&auto=format&fit=crop" },
  { id: 3, title: "Kerja Bakti", subtitle: "RT 05 · 15 Mei 2026", type: "admin", color: "bg-blue-500", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1673&auto=format&fit=crop" },
  { id: 4, title: "Posyandu Balita", subtitle: "RT 05 · 20 Mei 2026", type: "admin", color: "bg-amber-500", image: "https://images.unsplash.com/photo-1505751172107-1606d15a5f1e?q=80&w=1470&auto=format&fit=crop" },
];

const ANNOUNCEMENTS = [
  { id: 1, tag: "Penting", tagColor: "bg-red-50 text-red-500", title: "Jadwal Kerja Bakti Bulan Mei", summary: "Kerja bakti akan dilaksanakan pada hari Minggu, 15 Mei 2026 pukul 07.00 WIB di area...", date: "8 Mei 2026", fullText: "Kerja bakti ini bertujuan untuk membersihkan saluran air dan merapikan taman RT guna menghadapi musim hujan. Mohon setiap warga membawa peralatan kebersihan masing-masing. Konsumsi akan disediakan oleh panitia RT.", read: false },
  { id: 2, tag: "Info", tagColor: "bg-blue-50 text-blue-500", title: "Pembayaran Iuran Bulan Mei Dibuka", summary: "Iuran bulan Mei 2026 sudah dapat dibayarkan kepada bendahara RT mulai tanggal...", date: "5 Mei 2026", fullText: "Pengingat bagi warga yang belum melunasi iuran bulan sebelumnya agar segera melakukan pembayaran. Dana iuran digunakan untuk keamanan lingkungan dan pengelolaan sampah rutin. Terima kasih atas partisipasi aktif Bapak/Ibu.", read: true },
  { id: 3, tag: "Kegiatan", tagColor: "bg-green-50 text-green-500", title: "Posyandu Balita Minggu Depan", summary: "Posyandu balita akan dilaksanakan pada hari Minggu, 20 Mei 2026 pukul 08.00 WIB...", date: "3 Mei 2026", fullText: "Kegiatan rutin Posyandu Balita meliputi penimbangan berat badan, imunisasi dasar, dan pemberian makanan tambahan sehat. Diharapkan kehadiran Ibu dan Balita untuk pemantauan tumbuh kembang yang optimal.", read: true },
  { id: 4, tag: "Info", tagColor: "bg-blue-50 text-blue-500", title: "Pergantian Petugas Keamanan", summary: "Mulai tanggal 10 Mei 2026, akan ada pergantian personel keamanan shift malam...", date: "1 Mei 2026", fullText: "Pergantian ini dilakukan untuk peningkatan kualitas pengamanan lingkungan. Mohon kerjasama warga jika petugas melakukan patroli rutin di area perumahan pada jam-jam malam.", read: true },
  { id: 5, tag: "Kegiatan", tagColor: "bg-green-50 text-green-500", title: "Rapat Warga Triwulan", summary: "Agenda pembahasan pembangunan fasilitas balai RT 05 yang baru...", date: "28 Apr 2026", fullText: "Rapat akan difokuskan pada presentasi desain balai RT dan pengumpulan aspirasi warga terkait fasilitas apa saja yang diperlukan di dalamnya. Kesepakatan bersama sangat diharapkan.", read: true },
];

const ACTIVITIES = [
  { id: 1, date: "15", month: "MEI", title: "Kerja Bakti", time: "07.00 WIB", location: "Area RT 05" },
  { id: 2, date: "20", month: "MEI", title: "Posyandu Balita", time: "08.00 WIB", location: "Balai RT 05" },
  { id: 3, date: "28", month: "MEI", title: "Rapat Warga", time: "19.00 WIB", location: "Rumah Ketua RT" },
];

const IURAN_HISTORY = [
  { id: 1, month: "Apr 2026", amount: "Rp 50.000", status: "Lunas", statusColor: "text-green-500", date: "8 Apr 2026" },
  { id: 2, month: "Mar 2026", amount: "Rp 50.000", status: "Lunas", statusColor: "text-green-500", date: "5 Mar 2026" },
  { id: 3, month: "Feb 2026", amount: "Rp 50.000", status: "Lunas", statusColor: "text-green-500", date: "3 Feb 2026" },
  { id: 4, month: "Jan 2026", amount: "Rp 50.000", status: "Lunas", statusColor: "text-green-500", date: "7 Jan 2026" },
  { id: 5, month: "Des 2025", amount: "Rp 50.000", status: "Belum", statusColor: "text-red-500", date: "-" },
  { id: 6, month: "Nov 2025", amount: "Rp 50.000", status: "Lunas", statusColor: "text-green-500", date: "4 Nov 2025" },
];

// --- COMPONENTS ---

export function WargaDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("Beranda");

  useEffect(() => {
    const path = location.pathname;
    if (path.endsWith("/pengumuman")) setActiveTab("Pengumuman");
    else if (path.endsWith("/iuran")) setActiveTab("Iuran Saya");
    else if (path.endsWith("/profil")) setActiveTab("Profil");
    else setActiveTab("Beranda");
  }, [location]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans selection:bg-indigo-600 selection:text-white">
      {/* SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex w-[280px] flex-col bg-white/80 backdrop-blur-xl border-r border-neutral-100 p-8 fixed h-full z-50">
        <div className="space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-indigo-100">
              BS
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-neutral-800 uppercase tracking-tighter">Halo, Budi Santoso 👋</h3>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest leading-tight">
                RT 05 RW 03 · Kel. Sukamaju
              </p>
            </div>
          </div>

          <div className="h-px bg-neutral-100 w-full" />

          <nav className="space-y-2">
            {[
              { label: "Beranda", icon: <Home size={18} />, to: "/dashboard" },
              { label: "Pengumuman", icon: <Bell size={18} />, to: "/dashboard/pengumuman" },
              { label: "Iuran Saya", icon: <CreditCard size={18} />, to: "/dashboard/iuran" },
              { label: "Profil", icon: <User size={18} />, to: "/dashboard/profil" },
            ].map((item) => (
              <Link 
                key={item.label}
                to={item.to}
                className={`flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${
                  activeTab === item.label ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-neutral-400 hover:bg-neutral-50 hover:text-indigo-600'
                }`}
              >
                <span className={`${activeTab === item.label ? 'text-white' : 'text-neutral-400 group-hover:text-indigo-600'}`}>{item.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto pt-8">
          <button 
            onClick={() => navigate("/login")}
            className="flex items-center space-x-4 px-6 py-4 rounded-2xl text-red-400 hover:bg-red-50 hover:text-red-600 transition-all group w-full"
          >
            <LogOut size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Keluar</span>
          </button>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAV */}
      <nav className="lg:hidden fixed bottom-6 left-6 right-6 h-20 bg-white/80 backdrop-blur-2xl border border-white shadow-2xl rounded-[2rem] z-50 flex items-center justify-around px-4">
        {[
          { label: "Beranda", icon: <Home size={22} />, to: "/dashboard" },
          { label: "Pengumuman", icon: <Bell size={22} />, to: "/dashboard/pengumuman" },
          { label: "Iuran", icon: <CreditCard size={22} />, to: "/dashboard/iuran" },
          { label: "Profil", icon: <User size={22} />, to: "/dashboard/profil" },
        ].map((item) => (
          <Link 
            key={item.label}
            to={item.to}
            className={`flex flex-col items-center space-y-1 transition-all ${
              location.pathname === item.to || (item.label === "Beranda" && location.pathname === "/dashboard") ? 'text-indigo-600 scale-110' : 'text-neutral-300'
            }`}
          >
            {item.icon}
            <span className="text-[8px] font-black uppercase tracking-widest">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 lg:ml-[280px] p-6 lg:p-12 pb-32 lg:pb-12 text-left relative overflow-x-hidden">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/pengumuman" element={<PengumumanView />} />
          <Route path="/iuran" element={<IuranView />} />
          <Route path="/profil" element={<ProfilView />} />
        </Routes>
      </main>
    </div>
  );
}

function HomeView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex(activeIndex - 1);
  };
  const handleNext = () => {
    if (activeIndex < POSTERS.length - 1) setActiveIndex(activeIndex + 1);
  };

  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = 200; // Expected card width + gap
      scrollRef.current.scrollTo({
        left: activeIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-neutral-800 uppercase">Selamat Datang, Budi! 👋</h1>
          <p className="text-[10px] md:text-sm font-bold text-neutral-400 uppercase tracking-widest">
            RT 05 RW 03 · Kel. Sukamaju, Kec. Sumbersari, Kota Jember
          </p>
        </div>
        <button className="p-3 md:p-4 rounded-full bg-white border border-neutral-100 shadow-sm text-indigo-600 hover:scale-110 transition-all">
          <Bell size={24} />
        </button>
      </div>

      {/* POSTER CAROUSEL */}
      <div className="space-y-6">
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">/ Poster & Informasi</h2>
        <div className="relative group">
          {/* Navigation Arrows */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-xl border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-black transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-xl border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-black transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
          >
            <ChevronRight size={24} />
          </button>

          <div 
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar px-4"
          >
            {POSTERS.map((poster, index) => (
              <motion.div 
                key={poster.id}
                animate={{ scale: activeIndex === index ? 1.05 : 1, opacity: activeIndex === index ? 1 : 0.85 }}
                className="flex-shrink-0 w-[180px] md:w-[260px] aspect-[4/5] rounded-[2rem] overflow-hidden snap-center bg-neutral-200 shadow-2xl relative cursor-pointer"
                onClick={() => setActiveIndex(index)}
              >
                <img src={poster.image} className="w-full h-full object-cover" alt={poster.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                
                {poster.type === "system" && (
                  <div className="absolute top-4 right-4 text-white">
                    <Crown size={20} className="drop-shadow-lg" />
                  </div>
                )}

                <div className="absolute bottom-6 left-6 text-white space-y-1">
                  <h4 className="text-sm md:text-xl font-black uppercase tracking-tighter leading-none">{poster.title}</h4>
                  <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-80">{poster.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* DOT INDICATORS */}
          <div className="flex justify-center space-x-2 mt-4">
            {POSTERS.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${activeIndex === i ? 'w-8 bg-indigo-600' : 'w-2 bg-neutral-200'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/70 backdrop-blur-xl border border-white p-8 rounded-[2.5rem] shadow-sm flex items-center space-x-6 group hover:shadow-xl transition-all">
          <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Wallet size={32} />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]">Status Iuran Bulan Ini</p>
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-black text-green-600 uppercase tracking-tighter">LUNAS</span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-l border-neutral-100 pl-3">Dibayar: 10 Mei 2026</span>
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-xl border border-white p-8 rounded-[2.5rem] shadow-sm flex items-center space-x-6 group hover:shadow-xl transition-all">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Bell size={32} />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]">Pengumuman Baru</p>
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-black text-amber-600 uppercase tracking-tighter">3</span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-l border-neutral-100 pl-3">Belum dibaca</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* PENGUMUMAN TERBARU */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">/ Pengumuman Terbaru</h2>
            <Link to="/dashboard/pengumuman" className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:translate-x-2 transition-transform inline-flex items-center space-x-2">
              <span>Lihat Semua</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {ANNOUNCEMENTS.slice(0, 3).map((ann) => (
              <motion.div 
                key={ann.id}
                whileHover={{ scale: 1.01, x: 10 }}
                className="bg-white/70 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col md:flex-row justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter h-fit mt-1 ${ann.tagColor}`}>
                    {ann.tag}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-black text-neutral-800 uppercase tracking-tight">{ann.title}</h4>
                    <p className="text-[11px] font-bold text-neutral-400 leading-relaxed uppercase">{ann.summary}</p>
                  </div>
                </div>
                <div className="md:text-right shrink-0">
                  <span className="text-[9px] font-black text-neutral-300 uppercase tracking-widest">{ann.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* JADWAL KEGIATAN */}
        <div className="space-y-6">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">/ Kegiatan Mendatang</h2>
          <div className="space-y-4">
            {ACTIVITIES.map((act) => (
              <div key={act.id} className="bg-white/70 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-sm flex items-center space-x-4 group hover:shadow-lg transition-all">
                <div className="bg-indigo-600 rounded-2xl p-3 text-center min-w-[70px] shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                  <span className="block text-xl font-black text-white leading-none">{act.date}</span>
                  <span className="block text-[8px] font-black text-indigo-100 uppercase tracking-widest mt-1">{act.month}</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-neutral-800 uppercase tracking-tight text-sm inline-flex items-center gap-2">
                    <Calendar size={14} className="text-indigo-600" />
                    {act.title}
                  </h4>
                  <div className="flex flex-col space-y-0.5">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{act.time}</span>
                    <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest flex items-center gap-1">
                      <MapPin size={10} />
                      {act.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PengumumanView() {
  const [filter, setFilter] = useState("Semua");
  const filters = ["Semua", "Penting", "Info", "Kegiatan"];

  const filteredAnnouncements = filter === "Semua" 
    ? ANNOUNCEMENTS 
    : ANNOUNCEMENTS.filter(a => a.tag === filter);

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1">
        <h1 className="text-4xl font-black tracking-tighter text-neutral-800 uppercase">Pengumuman RT 05</h1>
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em]">/ Broadcast & Informasi Lingkungan</p>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
        {filters.map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              filter === f ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'bg-white border border-neutral-100 text-neutral-400 hover:bg-neutral-50'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredAnnouncements.map(ann => (
          <motion.div 
            key={ann.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white/70 backdrop-blur-xl border border-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all relative overflow-hidden group ${
              !ann.read ? 'border-l-4 border-l-indigo-600' : ''
            }`}
          >
            <div className="flex flex-col space-y-4">
              <div className="flex justify-between items-start">
                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${ann.tagColor}`}>
                  {ann.tag}
                </div>
                {!ann.read && (
                  <div className="absolute top-8 right-8 w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
                )}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-black text-neutral-800 uppercase tracking-tight group-hover:text-indigo-600 transition-colors">{ann.title}</h3>
                <p className="text-xs md:text-sm font-bold text-neutral-500 leading-relaxed uppercase tracking-tight">
                  {ann.fullText}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-50 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400">
                    <User size={14} />
                  </div>
                  <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Admin RT</span>
                </div>
                <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">{ann.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function IuranView() {
  const isLunas = true;

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1">
        <h1 className="text-4xl font-black tracking-tighter text-neutral-800 uppercase">Iuran Saya</h1>
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em]">/ Kelola & Riwayat Pembayaran</p>
      </div>

      {/* STATUS CARD */}
      <div className={`p-1 w-full rounded-[3rem] transition-all bg-gradient-to-br ${isLunas ? 'from-green-400 to-emerald-600 shadow-xl shadow-green-100' : 'from-amber-400 to-orange-600 shadow-xl shadow-amber-100'}`}>
        <div className="bg-white/95 backdrop-blur-xl p-10 md:p-14 rounded-[2.8rem] flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-white shadow-2xl ${isLunas ? 'bg-green-500' : 'bg-amber-500'}`}>
              {isLunas ? <CheckCircle size={48} /> : <Clock size={48} />}
            </div>
            <div className="space-y-2">
              <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tighter ${isLunas ? 'text-green-600' : 'text-amber-600'}`}>
                Iuran Bulan Mei 2026 — {isLunas ? 'LUNAS ✓' : 'BELUM LUNAS'}
              </h3>
              <p className="text-[11px] md:text-sm font-bold text-neutral-400 uppercase tracking-widest">
                {isLunas ? 'Dibayar pada: 10 Mei 2026 · Rp 50.000' : 'Jatuh tempo: 31 Mei 2026 · Rp 50.000'}
              </p>
            </div>
          </div>
          
          {!isLunas && (
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-center space-x-3">
              <AlertCircle size={20} className="text-amber-500" />
              <p className="text-[10px] font-black text-amber-800 uppercase tracking-tight">Hubungi bendahara RT untuk pembayaran</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-xl border border-white rounded-[3rem] shadow-sm overflow-hidden">
        <div className="p-10 border-b border-neutral-50 flex items-center justify-between">
          <h3 className="text-xs font-black text-neutral-800 uppercase tracking-widest">Riwayat Pembayaran</h3>
          <TrendingUp size={20} className="text-neutral-200" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50/50">
                <th className="px-10 py-6 text-[9px] font-black uppercase text-neutral-400 tracking-widest">Bulan</th>
                <th className="px-10 py-6 text-[9px] font-black uppercase text-neutral-400 tracking-widest">Jumlah</th>
                <th className="px-10 py-6 text-[9px] font-black uppercase text-neutral-400 tracking-widest">Status</th>
                <th className="px-10 py-6 text-[9px] font-black uppercase text-neutral-400 tracking-widest text-right">Tanggal Bayar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {IURAN_HISTORY.map((item) => (
                <tr key={item.id} className="hover:bg-neutral-50 transition-all font-bold group">
                  <td className="px-10 py-6">
                    <span className="text-[11px] font-black uppercase text-neutral-800 tracking-widest group-hover:text-indigo-600 transition-colors">{item.month}</span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-[11px] font-bold text-neutral-500 uppercase">{item.amount}</span>
                  </td>
                  <td className="px-10 py-6">
                    <div className={`px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest w-fit inline-block ${item.status === 'Lunas' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {item.status}
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">{item.date}</span>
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

function ProfilView() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1 text-center md:text-left">
        <h1 className="text-4xl font-black tracking-tighter text-neutral-800 uppercase">Profil Saya</h1>
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em]">/ Informasi Akun & Lingkungan</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* INFORMASI PRIBADI */}
        <div className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[3rem] shadow-sm space-y-8 flex flex-col items-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-600 text-white flex items-center justify-center text-4xl font-black shadow-2xl shadow-indigo-100 group-hover:rotate-6 transition-transform">
              BS
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-xl shadow-lg shadow-green-100 border border-white">
              <ShieldCheck size={20} />
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-neutral-800 uppercase tracking-tighter">Budi Santoso</h3>
            <div className="px-4 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest inline-block border border-green-100">
              Warga Aktif ✓
            </div>
            <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.2em] pt-1">RT 05 RW 03 · KEPALA KELUARGA</p>
          </div>

          <div className="w-full h-px bg-neutral-100" />

          <div className="w-full space-y-4">
            {[
              { label: "Email", value: "budi@rukunrt.com" },
              { label: "Nomor HP", value: "0812-3456-7890" },
              { label: "Alamat", value: "Jl. Mawar No. 12, RT 05" },
              { label: "Bergabung", value: "1 Januari 2026" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{item.label}</span>
                <span className="text-[11px] font-black text-neutral-800 uppercase tracking-tighter">{item.value}</span>
              </div>
            ))}
          </div>

          <button className="w-full py-4 md:py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
            Edit Profil
          </button>
        </div>

        {/* KEAMANAN & RT INFO */}
        <div className="space-y-8">
          <div className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[3rem] shadow-sm space-y-8">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest">/ Ubah Password</h3>
            <div className="space-y-4">
              <div className="space-y-2 group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest ml-2 group-focus-within:text-black transition-colors">Password Lama</label>
                <input type="password" placeholder="••••••••" className="w-full bg-neutral-50 px-6 py-4 rounded-2xl text-xs font-bold border border-neutral-100 outline-none focus:bg-white focus:ring-4 focus:ring-black/5 transition-all" />
              </div>
              <div className="space-y-2 group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest ml-2 group-focus-within:text-black transition-colors">Password Baru</label>
                <input type="password" placeholder="••••••••" className="w-full bg-neutral-50 px-6 py-4 rounded-2xl text-xs font-bold border border-neutral-100 outline-none focus:bg-white focus:ring-4 focus:ring-black/5 transition-all" />
              </div>
              <button className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-neutral-900 transition-all">
                Simpan
              </button>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[3rem] shadow-sm space-y-8">
            <div className="flex items-center space-x-3">
              <MapPin size={18} className="text-indigo-600" />
              <h3 className="text-xs font-black text-neutral-800 uppercase tracking-widest">Informasi RT Saya</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Nama RT", value: "RT 05 RW 03" },
                { label: "Kelurahan", value: "Sukamaju" },
                { label: "Kecamatan", value: "Sumbersari" },
                { label: "Kota", value: "Jember" },
                { label: "Kode RT", value: "RT05-EV55P" },
                { label: "Admin RT", value: "Rudi Hartono" },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">{item.label}</p>
                  <p className="text-[10px] font-black text-neutral-800 uppercase tracking-tighter">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button 
                onClick={() => window.open("https://wa.me/6281234567890", "_blank")}
                className="w-full py-4 bg-[#25D366] text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-green-100 hover:opacity-90 transition-all flex items-center justify-center space-x-3"
              >
                <MessageCircle size={16} />
                <span>Chat WhatsApp Admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
