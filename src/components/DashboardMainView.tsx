import { motion } from "motion/react";
import { Building2, Users2, CheckCircle2, Clock3, Eye, Crown, Image as ImageIcon } from "lucide-react";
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
import { StatCard } from "./DashboardComponents";
import { BAR_DATA, PIE_DATA } from "../constants";

export function DashboardMainView({ setActiveTab, onManageRT }: { setActiveTab: (t: string) => void, onManageRT: (name: string) => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* STATS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10 text-left">
        <StatCard icon={<Building2 />} title="Total RT" value="12" sub="+2 bulan ini" color="purple" />
        <StatCard icon={<Users2 />} title="Total Warga" value="1.2k" sub="840 aktif minggu ini" color="blue" />
        <StatCard icon={<CheckCircle2 />} title="Terverifikasi" value="940" sub="120 pending" color="green" />
        <StatCard icon={<Clock3 />} title="Menunggu" value="45" sub="Perlu ditindak" color="pink" />
      </div>

      {/* POSTER SECTION */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <span className="font-bold text-neutral-800">Poster Sistem & RT</span>
          <button 
            onClick={() => setActiveTab("Poster")}
            className="text-indigo-600 cursor-pointer text-[13px] font-medium hover:opacity-70 transition-opacity"
          >
            Kelola Poster →
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {/* SLOT 01: INDIGO */}
          <div className="min-w-[160px] h-[200px] bg-[#6366F1] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
             <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-white/60">01</span>
                <Crown size={16} className="text-white" />
             </div>
             <div className="flex-1 flex items-center justify-center">
                <Crown size={40} className="text-white" />
             </div>
             <div className="mt-auto">
                <p className="text-[11px] font-bold text-white uppercase tracking-tight truncate">RukunRT®</p>
                <p className="text-[8px] font-bold text-white/80 uppercase">Locked</p>
             </div>
          </div>

          {/* SLOT 02: TEAL */}
          <div className="min-w-[160px] h-[200px] bg-[#38B2AC] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
             <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-white/60">02</span>
                <ImageIcon size={16} className="text-white" />
             </div>
             <div className="flex-1 flex items-center justify-center">
                <ImageIcon size={40} className="text-white" />
             </div>
             <div className="mt-auto">
                <p className="text-[11px] font-bold text-white uppercase tracking-tight truncate">Promo Kemerdekaan</p>
                <div className="flex justify-between items-center">
                   <p className="text-[8px] font-bold text-white/80 uppercase">RT 05</p>
                </div>
             </div>
          </div>

          {/* SLOT 03: BLUE */}
          <div className="min-w-[160px] h-[200px] bg-[#3B82F6] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
             <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-white/60">03</span>
                <ImageIcon size={16} className="text-white" />
             </div>
             <div className="flex-1 flex items-center justify-center">
                <ImageIcon size={40} className="text-white" />
             </div>
             <div className="mt-auto">
                <p className="text-[11px] font-bold text-white uppercase tracking-tight truncate">HUT RI</p>
                <div className="flex justify-between items-center">
                   <p className="text-[8px] font-bold text-white/80 uppercase">RT 02</p>
                </div>
             </div>
          </div>

          {/* SLOT 04: AMBER */}
          <div className="min-w-[160px] h-[200px] bg-[#F59E0B] rounded-2xl p-4 flex flex-col relative snap-start shadow-lg hover:scale-[1.04] transition-transform duration-200">
             <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-white/60">04</span>
                <ImageIcon size={16} className="text-white" />
             </div>
             <div className="flex-1 flex items-center justify-center">
                <ImageIcon size={40} className="text-white" />
             </div>
             <div className="mt-auto">
                <p className="text-[11px] font-bold text-white uppercase tracking-tight truncate">Kerja Bakti</p>
                <div className="flex justify-between items-center">
                   <p className="text-[8px] font-bold text-white/80 uppercase">RT 03</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 text-left">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-md border border-white">
          <h3 className="text-lg font-bold mb-6 text-neutral-800">Jumlah Warga per RT</h3>
          <div className="h-[300px] w-full text-left">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BAR_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                <Tooltip 
                  cursor={{ fill: '#F9FAFB' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="warga" fill="#7C3AED" radius={[6, 6, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-white text-left">
          <h3 className="text-lg font-bold mb-6 text-neutral-800">Status Akun</h3>
          <div className="h-[200px] w-full text-left">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PIE_DATA} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {PIE_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 pt-4 text-left">
            {PIE_DATA.map((item) => (
              <div key={item.name} className="flex justify-between items-center bg-neutral-50 p-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{item.name}</span>
                </div>
                <span className="text-xs font-black">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY TABLE */}
      <div className="bg-white rounded-2xl p-4 md:p-8 shadow-md border border-white overflow-hidden text-left">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-neutral-800 text-left text-black">RT Terdaftar</h2>
          <button 
            onClick={() => setActiveTab("Kelola RT")}
            className="text-xs font-bold text-purple-600 hover:opacity-70 transition-opacity uppercase tracking-widest"
          >
            Lihat semua →
          </button>
        </div>
        
        <div className="overflow-x-auto text-left">
          <table className="w-full text-left">
            <thead className="text-left">
              <tr className="bg-neutral-50/50 text-left">
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Wilayah RT</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Kode Unik</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Kapasitas</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Admin Utama</th>
                <th className="px-8 py-5 text-right text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-left">
              {[1, 2, 3, 4].map(i => (
                <tr key={i} className="hover:bg-neutral-50/50 transition-colors group text-left">
                  <td className="px-8 py-6 text-left">
                    <div className="flex items-center space-x-3 text-left">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 font-bold text-xs uppercase shadow-inner">RT 0{i}</div>
                      <div>
                        <p className="text-sm font-bold text-neutral-800 text-black">RT 0{i} / Cluster Damai</p>
                        <p className="text-[10px] text-neutral-400 font-medium tracking-tight">Kebayoran Baru, Jaksel</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <code className="text-[10px] font-bold bg-neutral-100 px-2.5 py-1 rounded-lg text-neutral-500">RT0{i}-AB123</code>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-black text-black">{100 * i}</span>
                      <span className="text-[10px] font-bold text-neutral-300 uppercase">Warga</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2">
                       <div className="w-6 h-6 rounded-full bg-neutral-200 overflow-hidden shadow-sm">
                          <img src={`https://i.pravatar.cc/150?u=admin${i}`} alt="Admin" />
                       </div>
                       <p className="text-xs font-bold text-neutral-700">Admin Utama RT 0{i}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => onManageRT(`RT 0${i} / Cluster Damai`)}
                      className="p-2.5 text-neutral-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
