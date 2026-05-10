import { useRef, useState, ChangeEvent, FormEvent, ReactNode, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { 
  Plus, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Upload, 
  ChevronRight,
  LayoutDashboard,
  Building2,
  Users2,
  BarChart3,
  Bell,
  Search,
  CheckCircle2,
  Clock3,
  LogOut,
  MoreVertical,
  Menu,
  X,
  ArrowLeft,
  DoorOpen,
  XCircle,
  Info,
  MessageCircle,
  Hourglass,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";

export function Toast({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) {
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 50, opacity: 0 }}
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] px-6 py-3 rounded-full shadow-2xl flex items-center space-x-3 font-bold uppercase text-xs tracking-widest ${
        type === 'success' ? 'bg-black text-white' : 'bg-red-500 text-white'
      }`}
    >
      <span>{message}</span>
      <button onClick={onClose} className="hover:opacity-50">✕</button>
    </motion.div>
  );
}

export function NavItem({ label, to, active = false }: { label: string; to: string; active?: boolean; key?: string }) {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => label === "Home" ? navigate("/") : document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
      className={`px-4 md:px-5 py-1.5 md:py-2 text-[10px] md:text-sm font-medium rounded-full transition-all duration-300 uppercase ${
        active ? "bg-black text-white" : "hover:bg-black/5 text-black/60 hover:text-black"
      }`}
    >
      {label}
    </button>
  );
}

export function BackButton() {
  const navigate = useNavigate();
  return (
    <motion.button 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05, x: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate("/")}
      className="fixed top-6 left-6 md:top-10 md:left-10 z-[150] flex items-center space-x-3 bg-white/80 backdrop-blur-xl border border-black/5 px-5 py-3 rounded-2xl shadow-xl shadow-black/5 group transition-all"
    >
      <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-[-45deg] transition-transform">
        <ArrowLeft size={16} />
      </div>
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black">Kembali</span>
    </motion.button>
  );
}

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const hideNavbarPaths = ["/login", "/register", "/superadmin", "/admin", "/status", "/dashboard"];
  const shouldHideNavbar = hideNavbarPaths.some(path => location.pathname.startsWith(path));

  if (shouldHideNavbar) {
    return null;
  }

  const navLinks = ["Home", "Tentang", "Layanan", "Kegiatan"];
  const isHomePage = location.pathname === "/";

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-4 md:px-8 py-3 md:py-5 flex items-center justify-between ${
      (isScrolled || isMobileMenuOpen || !isHomePage) ? "bg-white/70 backdrop-blur-2xl border-b border-black/5 shadow-sm" : "bg-transparent"
    }`}>
      <Link to="/" className={`text-xl md:text-2xl font-black tracking-tighter cursor-pointer uppercase z-50 transition-colors duration-500 ${
        (isScrolled || isMobileMenuOpen || !isHomePage) ? "text-black" : "text-white mix-blend-difference"
      }`}>RUKUNRT®</Link>
      
      <div className={`hidden lg:flex items-center space-x-1 p-1 rounded-full backdrop-blur-sm transition-colors duration-500 ${
        (isScrolled || !isHomePage) ? "bg-black/5" : "bg-white/10"
      }`}>
        {navLinks.map((link) => (
          <NavItem key={link} label={link} to="/" active={location.pathname === "/" && link === "Home"} />
        ))}
      </div>

      <div className="flex items-center space-x-2 md:space-x-3 z-50">
        <div className="hidden sm:flex items-center space-x-2 md:space-x-3">
          <button 
            onClick={() => navigate("/login")}
            className={`px-4 md:px-7 py-2 md:py-2.5 border rounded-full font-bold text-[10px] md:text-xs transition-all duration-500 uppercase tracking-widest ${
              (isScrolled || isMobileMenuOpen || !isHomePage) ? "border-black/20 text-black hover:bg-black hover:text-white" : "border-white/40 text-white hover:bg-white hover:text-black"
            }`}
          >
            Masuk
          </button>
          <button 
            onClick={() => navigate("/register")}
            className={`px-4 md:px-7 py-2 md:py-2.5 rounded-full font-bold text-[10px] md:text-xs border transition-all duration-500 uppercase tracking-widest shadow-lg ${
              (isScrolled || isMobileMenuOpen || !isHomePage) ? "bg-black text-white border-black hover:bg-neutral-800 shadow-black/10" : "bg-white text-black border-white hover:bg-neutral-100 shadow-white/10"
            }`}
          >
            Daftar
          </button>
        </div>
        
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-2 rounded-full transition-colors ${
            (isScrolled || isMobileMenuOpen || !isHomePage) ? "text-black hover:bg-black/5" : "text-white hover:bg-white/10"
          }`}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-white/20 backdrop-blur-sm z-[90] lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] p-8 shadow-2xl lg:hidden flex flex-col space-y-6 z-[100] border border-black/5"
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link}
                    onClick={() => {
                      if (link === "Home") navigate("/");
                      else document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-3xl font-black uppercase tracking-tighter text-left py-3 border-b border-black/5 last:border-0 hover:translate-x-2 transition-transform duration-300"
                  >
                    {link}
                  </button>
                ))}
              </div>
              <div className="flex flex-col space-y-3 pt-6 sm:hidden border-t border-black/5">
                <button 
                  onClick={() => { navigate("/login"); setIsMobileMenuOpen(false); }}
                  className="w-full py-5 border border-black/10 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] bg-black text-white hover:bg-neutral-800 transition-colors shadow-xl shadow-black/10"
                >
                  Masuk Portal
                </button>
                <button 
                  onClick={() => { navigate("/register"); setIsMobileMenuOpen(false); }}
                  className="w-full py-5 border border-black/10 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] text-black hover:bg-black hover:text-white transition-colors"
                >
                  Daftar Warga
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const aboutTextRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const panels = gsap.utils.toArray<HTMLElement>(".panel");
    
    if (aboutTextRef.current) {
      const split = new SplitType(aboutTextRef.current, { 
        types: 'lines',
        lineClass: 'line-element'
      });

      split.lines?.forEach(line => {
        const wrapper = document.createElement('div');
        wrapper.className = 'line-wrapper';
        line.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      gsap.from(split.lines, {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: aboutTextRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
          scrub: false,
        }
      });
    }

    panels.forEach((panel) => {
      const content = panel.querySelector(".panel-content");
      if (content) {
        gsap.from(content, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          }
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, { scope: containerRef });

  return (
    <div className="font-sans overflow-x-hidden bg-white selection:bg-black selection:text-white" ref={containerRef}>
      <section className="panel sticky top-0 h-[100dvh] w-full flex flex-col justify-between pt-24 pb-8 md:pb-12 px-4 md:px-6 overflow-hidden bg-white z-0">
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none p-4 md:p-12">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1596422846543-b54652150118?q=80&w=2674&auto=format&fit=crop')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }} 
          />
        </div>

        <div className="relative z-10 flex justify-between items-start panel-content">
          <span className="text-[10px] md:text-xs font-medium tabular-nums opacity-60">001</span>
          <div className="text-right text-[10px] md:text-xs font-medium opacity-60 flex flex-col items-end space-y-0.5 md:space-y-1">
            <span>KEWARGAAN</span>
            <span>KEPEDULIAN</span>
            <span>GOTONG-ROYONG</span>
            <span>KOLABORASI</span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-4 md:gap-8 panel-content">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[14vw] md:text-[18vw] leading-[0.8] font-black tracking-tighter text-black uppercase"
          >
            RUKUN<br/>RT®
          </motion.h1>
          
          <div className="flex flex-col items-end">
            <div className="w-24 h-24 md:w-48 md:h-48 border border-black flex items-center justify-center mb-2 md:mb-4 bg-white/10 backdrop-blur-sm grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1635&auto=format&fit=crop" alt="Activity" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <span className="absolute inset-0 flex items-center justify-center font-bold text-white text-base md:text-xl mix-blend-difference pointer-events-none uppercase">002</span>
            </div>
            <div className="space-y-1 w-24 md:w-48">
              <div className="h-px w-full bg-black/20" />
              <div className="h-px w-1/2 bg-black/20" />
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="panel sticky top-0 min-h-[100dvh] bg-black text-white flex items-center py-20 md:py-32 px-4 md:px-6 z-10 shadow-[0_-50px_100px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 w-full panel-content">
          <div className="md:w-1/4">
            <span className="text-xs md:text-sm font-medium opacity-60 uppercase">* 003 — TENTANG KAMI</span>
          </div>
          <div className="md:w-3/4">
            <p ref={aboutTextRef} className="text-2xl md:text-5xl font-bold leading-tight tracking-tight uppercase">
              SEBUAH USAHA BERSAMA UNTUK MENCIPTAKAN LINGKUNGAN YANG HARMONIS, AMAN, DAN SEJAHTERA BAGI SETIAP WARGA,{" "}
              <span className="text-white/30">MENGEDEPANKAN NILAI-NILAI GOTONG ROYONG SERTA TRANSPARANSI DALAM SETIAP ASPEK KEHIDUPAN BERMASYARAKAT DI TINGKAT TERDEKAT.</span>
            </p>
          </div>
        </div>
      </section>

      <section id="kegiatan" className="panel sticky top-0 min-h-[100dvh] bg-black text-white flex items-center py-20 md:py-32 px-4 md:px-6 z-20 shadow-[0_-50px_100px_rgba(0,0,0,0.5)] border-t border-white/5">
        <div className="max-w-7xl mx-auto w-full panel-content">
          <div className="flex flex-col md:flex-row justify-between items-start mb-12 md:mb-24 gap-6 md:gap-8">
            <h2 className="text-4xl md:text-6xl font-black leading-none tracking-tighter uppercase shrink-0">TUJUAN<br/>UTAMA</h2>
            <p className="max-w-sm text-xs md:text-sm opacity-60 font-medium leading-relaxed uppercase">
              KAMI BERKOMITMEN UNTUK MEMBANGUN BASIS DATA WARGA YANG INTEGRATIF DAN MEMPERMUDAH AKSES PELAYANAN SOSIAL BAGI SELURUH LAPISAN MASYARAKAT.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <motion.div whileHover={{ y: -5 }} className="p-6 md:p-8 border-[0.5px] border-white/20 bg-white/5 aspect-square flex flex-col justify-between group">
              <span className="text-[10px] md:text-xs font-bold opacity-40">01</span>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-4 uppercase group-hover:text-white transition-colors">DIGITALISASI ADMINISTRASI</h3>
                <p className="text-[10px] md:text-xs opacity-60 leading-relaxed uppercase">PENGELOLAAN DATA WARGA YANG LEBIH MODERN, CEPAT, DAN AMAN TANPA KERUMITAN BIROKRASI MANUAL.</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="p-6 md:p-8 border-[0.5px] border-white/20 bg-white/5 aspect-square flex flex-col justify-between group md:translate-y-12">
              <span className="text-[10px] md:text-xs font-bold opacity-40">02</span>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-4 uppercase group-hover:text-white transition-colors">KOLABORASI SOSIAL</h3>
                <p className="text-[10px] md:text-xs opacity-60 leading-relaxed uppercase">MEMFASILITASI WADAH INTERAKSI DAN KERJA BAKTI WARGA GUNA MEMPERERAT HUBUNGAN ANTAR TETANGGA.</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="p-6 md:p-8 border-[0.5px] border-white/20 bg-white/5 aspect-square flex flex-col justify-between group">
              <span className="text-[10px] md:text-xs font-bold opacity-40">03</span>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-4 uppercase group-hover:text-white transition-colors">TRANSPARANSI DANA</h3>
                <p className="text-[10px] md:text-xs opacity-60 leading-relaxed uppercase">LAPORAN KEUANGAN RT YANG DAPAT DIAKSES OLEH SELURUH WARGA SECARA REAL-TIME DAN TERBUKA.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="layanan" className="panel sticky top-0 h-[100dvh] bg-white text-black flex items-center py-24 md:py-48 px-4 md:px-6 text-center z-30 shadow-[0_-50px_100px_rgba(0,0,0,0.1)]">
        <div className="max-w-4xl mx-auto flex flex-col items-center w-full panel-content">
          <span className="text-xs md:text-sm font-medium opacity-60 mb-6 md:mb-12 uppercase tracking-widest">* LAYANAN KAMI</span>
          <h2 className="text-2xl md:text-7xl font-bold tracking-tighter uppercase leading-[1.1]">
            KAMI MENYEDIAKAN<br className="hidden md:block"/> SISTEM INFORMASI,<br className="hidden md:block"/> SURAT PENGANTAR, DAN<br className="hidden md:block"/> PELAPORAN TERPADU.
          </h2>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-8 md:mt-16 flex items-center space-x-3 bg-black text-white px-6 md:px-10 py-3 md:py-5 rounded-full font-bold text-sm md:text-lg group">
            <span>MULAI SEKARANG</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </section>

      <footer className="relative px-4 md:px-6 py-8 md:py-12 border-t border-black/5 bg-white text-black z-40">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-[10px] md:text-sm font-bold tracking-tighter uppercase">© 2024 RUKUNRT. SEMUA HAK DILINDUNGI.</p>
          <div className="flex space-x-6 md:space-x-8 text-[10px] md:text-xs font-medium opacity-50 uppercase tracking-widest">
            <a href="#" className="hover:opacity-100 italic">Privacy</a>
            <a href="#" className="hover:opacity-100 italic">Terms</a>
            <a href="#" className="hover:opacity-100 italic">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Login() {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (email === "superadmin@rukunrt.com" && password === "admin123") {
      navigate("/superadmin");
    } else if (email === "adminrt@rukunrt.com" && password === "admin123") {
      navigate("/admin");
    } else if (email === "warga@rukunrt.com" && password === "admin123") {
      navigate("/dashboard");
    } else if (email === "kicked@rukunrt.com" && password === "admin123") {
      navigate("/status/kicked");
    } else if (email === "pending@rukunrt.com" && password === "admin123") {
      navigate("/status/pending");
    } else if (email === "rejected@rukunrt.com" && password === "admin123") {
      navigate("/status/rejected");
    } else {
      setError("Email atau password salah.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <BackButton />
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        <div className="bg-black text-white p-8 md:p-16 lg:p-24 flex flex-col justify-end order-2 lg:order-1 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] uppercase text-left relative z-10"
          >
            SELAMAT<br/>DATANG<br/>KEMBALI.
          </motion.h1>
          <p className="mt-6 text-sm md:text-lg opacity-40 font-bold uppercase tracking-[0.3em] italic text-left relative z-10">* Portal Resmi Warga RT</p>
        </div>

        <div className="bg-white text-black p-6 md:p-16 lg:p-24 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-md w-full mx-auto space-y-10 lg:space-y-16">
            <div className="space-y-4">
              <span className="text-[10px] font-black opacity-60 uppercase tracking-[0.3em] block text-left">/ Autentikasi</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-left text-black">Login Akun</h2>
              <button 
                onClick={() => navigate("/register")}
                type="button"
                className="text-[10px] md:text-xs font-bold text-neutral-400 hover:text-black transition-colors uppercase text-left tracking-widest"
              >
                Belum punya akun? <span className="text-black border-b border-black/20 pb-0.5 ml-1">Daftar sekarang</span>
              </button>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-red-100 flex items-center space-x-3"
              >
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                <span>{error}</span>
              </motion.div>
            )}

            <form className="space-y-8" onSubmit={handleLogin}>
              <div className="space-y-2 group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com" 
                  className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black placeholder:text-neutral-300"
                />
              </div>
              <div className="space-y-2 relative group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Security Password</label>
                <input 
                  type={showPass ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black placeholder:text-neutral-300"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-5 bottom-4 text-neutral-300 hover:text-black transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="pt-4">
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full bg-black text-white rounded-2xl py-4 md:py-5 font-black uppercase tracking-[0.3em] text-[11px] md:text-xs shadow-2xl shadow-black/20 hover:bg-neutral-900 transition-all"
                >
                  Akses Portal
                </motion.button>
              </div>
            </form>

            <div className="pt-8 flex flex-col items-center space-y-6">
              <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100 w-full">
                <p className="text-[9px] font-black uppercase text-neutral-400 tracking-widest mb-3 text-center">Demo Credentials</p>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => { setEmail("superadmin@rukunrt.com"); setPassword("admin123"); }}
                    className="text-[8px] font-bold text-neutral-500 hover:text-black transition-colors uppercase tracking-widest text-center"
                  >
                    Super Admin
                  </button>
                  <button 
                    onClick={() => { setEmail("adminrt@rukunrt.com"); setPassword("admin123"); }}
                    className="text-[8px] font-bold text-neutral-500 hover:text-black transition-colors uppercase tracking-widest text-center"
                  >
                    Admin RT
                  </button>
                  <button 
                    onClick={() => { setEmail("warga@rukunrt.com"); setPassword("admin123"); }}
                    className="text-[8px] font-bold text-neutral-500 hover:text-black transition-colors uppercase tracking-widest text-center"
                  >
                    Warga
                  </button>
                  <button 
                    onClick={() => { setEmail("kicked@rukunrt.com"); setPassword("admin123"); }}
                    className="text-[8px] font-bold text-neutral-500 hover:text-black transition-colors uppercase tracking-widest text-center"
                  >
                    Kicked
                  </button>
                  <button 
                    onClick={() => { setEmail("pending@rukunrt.com"); setPassword("admin123"); }}
                    className="text-[8px] font-bold text-neutral-500 hover:text-black transition-colors uppercase tracking-widest text-center"
                  >
                    Pending
                  </button>
                  <button 
                    onClick={() => { setEmail("rejected@rukunrt.com"); setPassword("admin123"); }}
                    className="text-[8px] font-bold text-neutral-500 hover:text-black transition-colors uppercase tracking-widest text-center"
                  >
                    Rejected
                  </button>
                </div>
              </div>
              <button className="text-[10px] font-black text-neutral-300 hover:text-black transition-colors uppercase tracking-[0.2em] italic">
                Lupa password?
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const navigate = useNavigate();

  const [showToast, setShowToast] = useState(false);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      navigate("/status/pending");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence>
        {showToast && (
          <Toast 
            message="Pendaftaran berhasil! Dokumen kamu sedang diproses." 
            type="success" 
            onClose={() => setShowToast(false)} 
          />
        )}
      </AnimatePresence>
      <BackButton />
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        <div className="bg-white text-black p-6 md:p-16 lg:p-24 flex flex-col justify-center order-1">
          <div className="max-w-md w-full mx-auto space-y-10 lg:space-y-16">
            <div className="space-y-4">
              <span className="text-[10px] font-black opacity-60 uppercase tracking-[0.3em] block text-left">/ Registrasi</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-left text-black">Buat Akun</h2>
              <button 
                onClick={() => navigate("/login")}
                type="button"
                className="text-[10px] md:text-xs font-bold text-neutral-400 hover:text-black transition-colors uppercase text-left tracking-widest"
              >
                Sudah punya akun? <span className="text-black border-b border-black/20 pb-0.5 ml-1">Masuk sekarang</span>
              </button>
            </div>

            <form className="space-y-6" onSubmit={handleRegister}>
              <div className="space-y-2 group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Nama Lengkap</label>
                <input type="text" placeholder="John Doe" className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black" />
              </div>
              <div className="space-y-2 group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Email Address</label>
                <input type="email" placeholder="name@company.com" className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Password</label>
                  <input type="password" placeholder="••••••••" className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black" />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Konfirmasi</label>
                  <input type="password" placeholder="••••••••" className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black" />
                </div>
              </div>
              
              <div className="space-y-2 group">
                <label className="text-[9px] font-black uppercase text-neutral-400 tracking-widest pl-1 group-focus-within:text-black transition-colors">Kode RT</label>
                <input type="text" placeholder="RT03-XK92P" className="bg-neutral-50 border border-neutral-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-black/5 focus:border-black w-full px-6 py-4 text-sm md:text-base font-bold outline-none transition-all text-black uppercase" />
                <p className="text-[8px] font-bold opacity-30 uppercase tracking-widest pl-1">Minta kode unik ke petugas RT kamu.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <FileUpload id="ktp-upload" label="KTP" />
                <FileUpload id="kk-upload" label="KK" />
              </div>

              <div className="pt-6">
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-black text-white rounded-2xl py-4 md:py-5 font-black uppercase tracking-[0.3em] text-[11px] md:text-xs shadow-2xl shadow-black/20 hover:bg-neutral-900 transition-all"
                >
                  Daftar Sekarang
                </motion.button>
              </div>
            </form>

            <p className="text-[8px] md:text-[10px] text-center font-bold opacity-30 uppercase tracking-widest leading-relaxed max-w-[300px] mx-auto italic">
              * Akun kamu akan divalidasi manual oleh Admin RT sebelum mendapatkan akses penuh.
            </p>
          </div>
        </div>

        <div className="bg-black text-white p-8 md:p-16 lg:p-24 flex flex-col justify-end order-2 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2" />
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] uppercase text-left relative z-10"
          >
            GABUNG<br/>BERSAMA<br/>WARGA.
          </motion.h1>
          <p className="mt-6 text-sm md:text-lg opacity-40 font-bold uppercase tracking-[0.3em] italic text-left relative z-10">* Membangun Komunitas Digital Lokal</p>
        </div>
      </div>
    </div>
  );
}

export function PendingScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#FFFBEB] opacity-50 z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/30 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/30 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 z-0" />

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-xl w-full bg-white/70 backdrop-blur-2xl border border-white shadow-2xl shadow-amber-200/50 rounded-[3rem] p-8 md:p-16 text-center space-y-10 relative z-10"
      >
        <div className="space-y-6">
          <Link to="/" className="flex justify-center group">
            <span className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase group-hover:scale-105 transition-transform">RUKUNRT®</span>
          </Link>
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 shadow-inner relative"
            >
              <div className="absolute inset-0 bg-amber-400/20 rounded-full animate-ping" />
              <Clock size={64} className="relative z-10" />
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase text-black">Sedang Menunggu Verifikasi</h2>
              <p className="text-[11px] md:text-sm font-bold text-neutral-400 uppercase tracking-widest leading-relaxed">
                Dokumen kamu sudah kami terima.<br/>Admin RT sedang memverifikasi KTP dan KK kamu.
              </p>
            </div>
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-between max-w-sm mx-auto pt-4 overflow-x-auto">
            <div className="flex flex-col items-center space-y-2 min-w-[80px]">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-100">
                <CheckCircle size={16} />
              </div>
              <span className="text-[8px] font-black uppercase text-green-600 tracking-tighter">Pendaftaran</span>
            </div>
            <div className="flex-1 h-px bg-neutral-100 mx-2 mb-6" />
            <div className="flex flex-col items-center space-y-2 min-w-[80px]">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-100 animate-pulse">
                <Clock size={16} />
              </div>
              <span className="text-[8px] font-black uppercase text-amber-600 tracking-tighter">Verifikasi Admin</span>
            </div>
            <div className="flex-1 h-px bg-neutral-100 mx-2 mb-6" />
            <div className="flex flex-col items-center space-y-2 min-w-[80px]">
              <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-300 flex items-center justify-center">
                <CheckCircle size={16} />
              </div>
              <span className="text-[8px] font-black uppercase text-neutral-300 tracking-tighter">Akses Diberikan</span>
            </div>
          </div>

          <div className="p-6 bg-amber-50/50 border border-amber-100 rounded-[2rem] flex items-start space-x-4 text-left">
            <div className="shrink-0 text-amber-500 mt-0.5">
              <Info size={20} />
            </div>
            <p className="text-[10px] md:text-xs font-black text-amber-800 uppercase tracking-tight leading-relaxed">
              Proses verifikasi biasanya memakan waktu 1x24 jam. Kamu akan dihubungi oleh Admin RT melalui WhatsApp jika ada kendala atau data yang tidak sesuai.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button 
            onClick={() => navigate("/login")}
            className="text-[10px] font-black text-neutral-300 hover:text-black transition-colors uppercase tracking-[0.2em]"
          >
            Logout
          </button>
        </div>

        <p className="text-[9px] font-black text-neutral-300 uppercase tracking-tighter italic">RukunRT® · Sistem Portal Warga Digital</p>
      </motion.div>
    </div>
  );
}

export function RejectedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#FDF2F2] opacity-50 z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/30 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/30 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 z-0" />

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-2xl w-full bg-white/70 backdrop-blur-2xl border border-white shadow-2xl shadow-red-200/50 rounded-[3rem] p-8 md:p-12 text-center space-y-10 relative z-10"
      >
        <div className="space-y-6">
          <div className="flex justify-center">
            <span className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase">RUKUNRT®</span>
          </div>
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-red-500 shadow-inner relative">
              <div className="absolute inset-0 bg-red-400/10 rounded-full blur-xl" />
              <XCircle size={48} className="relative z-10" />
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl font-black tracking-tighter uppercase text-black">Verifikasi Ditolak</h2>
              <p className="text-[11px] md:text-sm font-bold text-neutral-400 uppercase tracking-widest">Maaf, dokumen kamu tidak berhasil diverifikasi.</p>
            </div>
          </div>

          <div className="p-6 bg-red-50 border border-red-100 rounded-[2rem] text-left space-y-3">
            <div className="flex items-center space-x-2 text-red-500">
              <AlertCircle size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">Alasan Penolakan:</span>
            </div>
            <p className="text-xs font-bold text-red-800 uppercase tracking-tight">FOTO KTP BURAM DAN TIDAK TERBACA JELAS. SILAKAN UPLOAD ULANG DENGAN PENCAHAYAAN YANG LEBIH BAIK.</p>
          </div>

          <div className="space-y-6 text-left">
            <div className="space-y-1">
              <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest">Apa yang harus dilakukan?</h3>
              <div className="h-px bg-neutral-100 w-full" />
            </div>
            <ul className="space-y-3">
              {[
                "Pastikan foto KTP dan KK terlihat jelas dan tidak buram",
                "Pastikan semua data pada dokumen sesuai",
                "Upload ulang dokumen kamu di bawah ini"
              ].map((step, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-black text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-xs font-bold text-black uppercase tracking-tight">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* UPLOAD SECTION */}
          <div className="bg-white/50 border border-neutral-100 p-6 rounded-[2.5rem] space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <FileUpload id="ktp-retry" label="KTP" />
              <FileUpload id="kk-retry" label="KK" />
            </div>
            <div className="space-y-2">
               <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => navigate("/status/pending")}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
               >
                Kirim Ulang Dokumen
               </motion.button>
               <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest text-center">📐 800 × 1000 px · JPG atau PNG · Maks. 2MB</p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button 
            onClick={() => navigate("/login")}
            className="text-[10px] font-black text-neutral-300 hover:text-black transition-colors uppercase tracking-[0.2em]"
          >
            Logout
          </button>
        </div>

        <p className="text-[9px] font-black text-neutral-300 uppercase tracking-tighter italic">RukunRT® · Sistem Portal Warga Digital</p>
      </motion.div>
    </div>
  );
}

export function KickedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#FDF2F2] opacity-50 z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/30 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/30 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 z-0" />

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-xl w-full bg-white/70 backdrop-blur-2xl border border-white shadow-2xl shadow-red-200/50 rounded-[3rem] p-8 md:p-16 text-center space-y-10 relative z-10"
      >
        <div className="space-y-6">
          <div className="flex justify-center">
            <span className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase">RUKUNRT®</span>
          </div>
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center text-red-500 shadow-inner relative"
            >
              <div className="absolute inset-0 bg-red-400/10 rounded-full blur-xl" />
              <DoorOpen size={64} className="relative z-10" />
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase text-black">Anda Telah Dikeluarkan</h2>
              <p className="text-[11px] md:text-sm font-bold text-neutral-400 uppercase tracking-widest leading-relaxed">
                Akses Anda ke portal RT ini telah dicabut oleh Admin RT.
              </p>
            </div>
          </div>

          <div className="p-6 bg-red-50/50 border border-red-100 rounded-[2rem] flex items-start space-x-4 text-left">
            <div className="shrink-0 text-red-500 mt-0.5">
              <Info size={20} />
            </div>
            <p className="text-[10px] md:text-xs font-black text-red-800 uppercase tracking-tight leading-relaxed">
              Jika Anda merasa ini adalah kesalahan, silakan hubungi Admin RT Anda secara langsung untuk klarifikasi lebih lanjut.
            </p>
          </div>
        </div>

        <div className="h-px bg-neutral-100 w-full" />

        <div className="flex flex-col sm:flex-row gap-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.open("https://wa.me/6281234567890", "_blank")}
            className="flex-1 bg-[#25D366] text-white py-5 rounded-full font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-green-100 hover:opacity-90 transition-all flex items-center justify-center space-x-3"
          >
            <MessageCircle size={16} />
            <span>Chat WhatsApp Admin</span>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/register")}
            className="flex-1 bg-white border-2 border-neutral-100 py-5 rounded-full font-black uppercase text-[10px] tracking-[0.2em] text-neutral-400 hover:bg-neutral-50 transition-all flex items-center justify-center space-x-3"
          >
             <span>Daftar RT Lain</span>
          </motion.button>
        </div>

        <div className="pt-2">
          <button 
            onClick={() => navigate("/login")}
            className="text-[10px] font-black text-neutral-300 hover:text-black transition-colors uppercase tracking-[0.2em]"
          >
            Logout
          </button>
        </div>

        <p className="text-[9px] font-black text-neutral-300 uppercase tracking-tighter italic">RukunRT® · Sistem Portal Warga Digital</p>
      </motion.div>
    </div>
  );
}

export function FileUpload({ label, id }: { label: string; id: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/heic', 'image/heif'];
    const extension = selectedFile.name.split('.').pop()?.toLowerCase();
    const isHeic = extension === 'heic' || extension === 'heif';

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File terlalu besar, maksimal 5MB");
      setFile(null);
      setPreview(null);
      return;
    }

    setError(null);
    setFile(selectedFile);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-2 text-left">
      <label 
        htmlFor={id}
        className={`relative border-2 border-black border-dashed rounded-2xl flex flex-col items-center justify-center space-y-2 hover:bg-black/5 transition-colors group cursor-pointer aspect-square overflow-hidden ${preview ? 'border-solid border-black' : 'p-4 md:p-6 text-black border-black border-2'}`}
      >
        <input 
          type="file" 
          id={id} 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange}
        />
        
        {!preview ? (
          <>
            <Upload size={16} className="opacity-30 group-hover:opacity-100 transition-opacity text-black border-black" />
            <span className="text-[8px] md:text-[10px] font-bold uppercase opacity-60 text-black border-black">Upload {label}</span>
          </>
        ) : (
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        )}
      </label>
      
      {error && (
        <p className="text-[7px] md:text-[9px] text-red-500 font-bold uppercase">{error}</p>
      )}
      
      {file && !error && (
        <div className="text-[7px] md:text-[9px] font-bold uppercase opacity-40 leading-tight">
          <p className="truncate max-w-[100px]">{file.name}</p>
          <p>{formatSize(file.size)}</p>
        </div>
      )}
    </div>
  );
}
