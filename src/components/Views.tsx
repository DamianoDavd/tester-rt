import { motion } from "motion/react";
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
  Shield, 
  Database, 
  Bell, 
  Smartphone, 
  Plus, 
  Eye, 
  Settings, 
  Upload, 
  EyeOff, 
  ArrowRight, 
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  Clock3,
  Users2
} from "lucide-react";
import { useState } from "react";
import { BAR_DATA, PIE_DATA, COLORS } from "../constants";

export function StatistikView() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 text-left">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 text-left">
          <h3 className="text-xl font-bold mb-8 text-black">Distribusi Usia Warga</h3>
          <div className="h-[300px] w-full text-left">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { range: '0-10', val: 120 },
                { range: '11-20', val: 240 },
                { range: '21-35', val: 450 },
                { range: '36-50', val: 320 },
                { range: '50+', val: 180 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                <Tooltip cursor={{ fill: '#F9FAFB' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Bar dataKey="val" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 text-left">
          <h3 className="text-xl font-bold mb-8 text-black">Status Pekerjaan</h3>
          <div className="h-[300px] w-full text-left">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[
                  { name: 'Karyawan', val: 40 },
                  { name: 'Wirausaha', val: 25 },
                  { name: 'Pelajar', val: 20 },
                  { name: 'Lainnya', val: 15 },
                ]} innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="val">
                  {COLORS.map((color, index) => <Cell key={index} fill={color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function PengaturanView() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-8 text-left">
      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden text-left">
        <div className="p-8 border-b border-neutral-50 flex items-center space-x-6 text-left">
          <div className="w-20 h-20 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 font-black text-2xl shadow-inner">SA</div>
          <div className="text-left">
            <h3 className="text-2xl font-bold text-black">Super Admin Headquarters</h3>
            <p className="text-sm text-neutral-400 font-medium">superadmin@rukunrt.com</p>
          </div>
        </div>
        
        <div className="p-8 space-y-10 text-left">
          <section className="space-y-4 text-left">
            <h4 className="text-[10px] font-black uppercase text-neutral-400 tracking-widest flex items-center space-x-2">
              <Shield size={12} />
              <span>Keamanan Sistem</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <button className="flex items-center justify-between p-4 bg-neutral-50 rounded-2xl hover:bg-neutral-100 transition-colors group text-left">
                <div className="flex items-center space-x-3 text-left">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-neutral-400 group-hover:text-purple-600 shadow-sm"><Settings size={16} /></div>
                  <span className="text-xs font-bold text-black">Ganti Password Utama</span>
                </div>
                <ChevronRight size={14} className="text-neutral-300" />
              </button>
              <button className="flex items-center justify-between p-4 bg-neutral-50 rounded-2xl hover:bg-neutral-100 transition-colors group text-left">
                <div className="flex items-center space-x-3 text-left">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-neutral-400 group-hover:text-purple-600 shadow-sm"><Smartphone size={16} /></div>
                  <span className="text-xs font-bold text-black">Dua Faktor Autentikasi</span>
                </div>
                <div className="w-10 h-5 bg-purple-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                </div>
              </button>
            </div>
          </section>

          <section className="space-y-4 text-left">
            <h4 className="text-[10px] font-black uppercase text-neutral-400 tracking-widest flex items-center space-x-2 text-left">
              <Database size={12} />
              <span>Data & Backup</span>
            </h4>
            <div className="p-6 bg-blue-50/50 rounded-3xl border border-blue-100 flex items-center justify-between text-left">
              <div className="text-left">
                <p className="text-sm font-bold text-blue-900">Backup Otomatis Terjadwal</p>
                <p className="text-[10px] text-blue-700/60 font-medium">Backup terakhir dilakukan 2 jam yang lalu</p>
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-200">Backup Now</button>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

export function ManageRTDetailView({ rtName, onBack }: { rtName: string; onBack: () => void }) {
  const [activeSubTab, setActiveSubTab] = useState("Warga");
  const [selectedResident, setSelectedResident] = useState<any | null>(null);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-left">
        <div className="flex items-center space-x-4 text-left">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-400 hover:text-black transition-all">
            <ChevronRight size={22} className="rotate-180" />
          </button>
          <div className="text-left">
            <h2 className="text-2xl font-bold text-neutral-800 text-black">{rtName}</h2>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Wilayah Terakreditasi</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-2 text-left w-full md:w-auto">
          {["Warga", "Admin", "Iuran", "Laporan"].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeSubTab === tab ? "bg-black text-white shadow-lg" : "bg-white text-neutral-400 hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 text-left">
        <div className="lg:col-span-3 space-y-6 text-left">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden text-left">
            <div className="p-6 border-b border-neutral-50 flex justify-between items-center text-left">
              <h3 className="text-sm font-black uppercase tracking-[0.15em] text-black">Daftar Warga Terdaftar</h3>
              <button 
                className="flex items-center space-x-2 text-[10px] font-black text-purple-600 uppercase tracking-widest"
              >
                <Plus size={14} />
                <span>Tambah Warga</span>
              </button>
            </div>
            <div className="overflow-x-auto text-left">
              <table className="w-full text-left">
                <thead className="text-left">
                  <tr className="bg-neutral-50/50 text-left">
                    <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Warga</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Bergabung</th>
                    <th className="px-8 py-4 text-right text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {[1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-full bg-neutral-100" />
                          <div>
                            <p className="text-sm font-bold text-black border-black">Warga Contoh {i}</p>
                            <p className="text-[10px] text-neutral-400">Blok A-0{i}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[8px] font-black uppercase tracking-widest">Tetap</span>
                      </td>
                      <td className="px-8 py-5 text-xs text-neutral-400 font-medium">Jan 2024</td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => setSelectedResident({ id: i, name: `Warga Contoh ${i}` })}
                          className="p-2 text-neutral-400 hover:text-black"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-left">
           <div className="bg-black text-white rounded-3xl p-8 space-y-6 shadow-xl shadow-purple-900/10 text-left">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Wilayah Insight</h3>
              <div className="space-y-6 text-left">
                <div>
                   <p className="text-4xl font-black text-white">98%</p>
                   <p className="text-[9px] font-bold uppercase tracking-widest opacity-40">Tingkat Keaktifan</p>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full w-[98%] bg-purple-500" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-left">
                   <div>
                      <p className="text-lg font-black text-white">42</p>
                      <p className="text-[8px] font-bold uppercase opacity-40">Rumah</p>
                   </div>
                   <div>
                      <p className="text-lg font-black text-white">12</p>
                      <p className="text-[8px] font-bold uppercase opacity-40">Pendatang</p>
                   </div>
                </div>
              </div>
           </div>

           <div className="bg-white rounded-3xl p-6 border border-neutral-100 shadow-sm text-left">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-6 font-black">Admin Bertanggung Jawab</h3>
              <div className="flex items-center space-x-3 text-left">
                 <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 font-black text-sm">AU</div>
                 <div className="text-left">
                    <p className="text-sm font-bold text-black border-black">Admin Utama</p>
                    <p className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full inline-block mt-1">ONLINE</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
      {selectedResident && <ResidentDetailView resident={selectedResident} onBack={() => setSelectedResident(null)} />}
    </motion.div>
  );
}

export function ResidentDetailView({ resident, onBack }: { resident: any; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 text-left max-w-5xl mx-auto">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-400 hover:text-black transition-all">
          <ChevronRight size={22} className="rotate-180" />
        </button>
        <h2 className="text-2xl font-bold text-neutral-800 text-black">Detail Profil Warga</h2>
      </div>

      <div className="bg-white rounded-[40px] p-8 md:p-14 shadow-sm border border-neutral-100 text-left">
        <div className="flex flex-col md:flex-row gap-12 text-left">
          {/* Avatar Section */}
          <div className="flex flex-col items-center space-y-6 text-left">
            <div className="w-40 h-40 rounded-[2.5rem] bg-neutral-50 flex items-center justify-center text-neutral-300 shadow-inner overflow-hidden">
               <img src={`https://i.pravatar.cc/300?u=${resident.id}`} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">Status: Terverifikasi</div>
          </div>

          {/* Details Section */}
          <div className="flex-1 space-y-12 text-left">
            <div className="text-left">
              <h3 className="text-3xl font-black text-black mb-1 capitalize">{resident.name}</h3>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-[0.2em]">IDENTITAS WARGA BLOX A-0{resident.id}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-neutral-300 tracking-widest">Email Address</p>
                <p className="text-sm font-bold text-black border-black">warga-{resident.id}@rukunrt.com</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-neutral-300 tracking-widest">Phone Number</p>
                <p className="text-sm font-bold text-black border-black">+62 812-9088-771{resident.id}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-neutral-300 tracking-widest text-left">Pekerjaan</p>
                <p className="text-sm font-bold text-black border-black text-left">Wirausaha Mandiri</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-neutral-300 tracking-widest text-left">Status Perkawinan</p>
                <p className="text-sm font-bold text-black border-black text-left">Menikah</p>
              </div>
            </div>

            <div className="pt-8 border-t border-neutral-50 flex gap-4 text-left">
              <button className="flex items-center space-x-2 px-6 py-3 bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-black/10">
                <Settings size={14} />
                <span>Edit Profil</span>
              </button>
              <button className="flex items-center space-x-2 px-6 py-3 bg-white border border-neutral-100 text-neutral-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-red-500 hover:border-red-100 transition-all">
                <EyeOff size={14} />
                <span>Nonaktifkan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
