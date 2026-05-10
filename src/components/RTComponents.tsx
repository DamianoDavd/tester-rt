import { motion } from "motion/react";
import { Plus, Search, ChevronRight, Users2, CheckCircle2 } from "lucide-react";
import { RTData } from "../types";

export function KelolaRTView({ onManageRT, onEditRT, onAddRT }: { onManageRT: (n: string) => void; onEditRT: (data: any) => void; onAddRT: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <h2 className="text-2xl font-bold text-neutral-800 text-left text-black">Kelola Seluruh RT</h2>
        <button 
          onClick={onAddRT}
          className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-full font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-purple-200"
        >
          <Plus size={16} />
          <span>Tambah RT Baru</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 flex flex-col md:flex-row justify-between gap-4 text-left">
        <div className="relative group flex-1 max-w-md text-left">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-purple-500 transition-colors" />
          <input type="text" placeholder="Cari nama RT, cluster, atau kode..." className="pl-12 pr-6 py-2.5 bg-neutral-50 rounded-xl text-xs font-medium w-full outline-none focus:ring-2 focus:ring-purple-100 placeholder:text-neutral-300 text-black" />
        </div>
        <div className="flex space-x-2 text-left">
          <button className="px-4 py-2 bg-neutral-50 text-neutral-500 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-100">Status</button>
          <button className="px-4 py-2 bg-neutral-50 text-neutral-500 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-100">Export</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100 hover:shadow-xl hover:shadow-purple-900/5 transition-all text-left"
          >
            <div className="flex justify-between items-start mb-6 text-left">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 font-black text-xs shadow-inner">RT 0{i}</div>
              <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[8px] font-black uppercase tracking-widest">Aktif</div>
            </div>

            <div className="space-y-1 text-left">
              <h3 className="text-lg font-bold text-neutral-800 text-black">RT 0{i} / Cluster Damai</h3>
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Kebayoran Baru, Jaksel</p>
            </div>

            <div className="mt-6 p-4 bg-neutral-50 rounded-2xl grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Warga</p>
                <div className="flex items-center space-x-1">
                  <p className="text-sm font-black text-black">{100 + i * 15}</p>
                  <span className="text-[10px] font-bold text-neutral-300">UP</span>
                </div>
              </div>
              <div>
                <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Kode RT</p>
                <p className="text-[10px] font-mono font-bold text-neutral-800 text-black">RT0{i}-AB123</p>
              </div>
            </div>

            <div className="mt-6 flex space-x-2 text-left">
              <button 
                onClick={() => onEditRT({ id: i, name: `RT 0${i} / Cluster Damai`, code: `RT0${i}-AB123` })}
                className="flex-1 py-3 bg-white border border-neutral-100 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-purple-200 hover:text-purple-600 transition-all text-black"
              >
                Edit
              </button>
              <button 
                onClick={() => onManageRT(`RT 0${i} / Cluster Damai`)}
                className="flex-1 py-3 bg-black text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:opacity-80 transition-all"
              >
                Manage
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function TambahRTFormView({ onBack }: { onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-4xl mx-auto space-y-8 text-left pb-20">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-400 hover:text-black transition-all">
          <ChevronRight size={22} className="rotate-180" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-neutral-800 text-black">Registrasi Wilayah Baru</h2>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Lengkapi data untuk mendaftarkan RT baru ke sistem</p>
        </div>
      </div>

      <div className="bg-white rounded-[40px] p-8 md:p-14 shadow-sm border border-neutral-100">
        <div className="space-y-12">
          {/* Section 1: Basic Info */}
          <section className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-1.5 h-6 bg-purple-600 rounded-full" />
              <h3 className="text-sm font-black uppercase tracking-[0.15em] text-black">Informasi Dasar</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Nama RT / Wilayah</label>
                <input type="text" placeholder="Contoh: RT 005 / Cluster Akasia" className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black placeholder:text-neutral-300" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Kode RT (Customizable)</label>
                <input type="text" placeholder="RT05-XXXXX" className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-mono outline-none focus:ring-2 focus:ring-purple-100 text-black placeholder:text-neutral-300" />
              </div>
            </div>
          </section>

          {/* Section 2: Address */}
          <section className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-1.5 h-6 bg-blue-500 rounded-full" />
              <h3 className="text-sm font-black uppercase tracking-[0.15em] text-black">Detail Alamat & Lokasi</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">Provinsi</label>
                <select className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-xs font-bold outline-none text-black appearance-none cursor-pointer">
                  <option>Pilih Provinsi</option>
                  <option>DKI Jakarta</option>
                  <option>Jawa Barat</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">Kota / Kabupaten</label>
                <select className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-xs font-bold outline-none text-black appearance-none cursor-pointer">
                  <option>Pilih Kota</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">Kecamatan</label>
                <input type="text" placeholder="Nama Kecamatan" className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-xs font-bold outline-none text-black placeholder:text-neutral-300" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">Alamat Lengkap</label>
              <textarea placeholder="Masukan alamat lengkap perumahan atau wilayah..." rows={3} className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-xs font-bold outline-none text-black resize-none placeholder:text-neutral-300" />
            </div>
          </section>

          {/* Section 3: Akun Admin Utama */}
          <section className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-1.5 h-6 bg-green-500 rounded-full" />
              <h3 className="text-sm font-black uppercase tracking-[0.15em] text-black">Akun Admin Utama</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Nama Lengkap Admin</label>
                <input type="text" placeholder="Nama admin yang bertanggung jawab..." className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black placeholder:text-neutral-300" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Email Admin</label>
                <input type="email" placeholder="email@admin.com" className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black placeholder:text-neutral-300" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block text-left">Password Sementara</label>
                <input type="password" placeholder="••••••••" className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black placeholder:text-neutral-300 text-left" />
              </div>
            </div>
          </section>

          {/* CTA Buttons */}
          <div className="pt-10 flex flex-col md:flex-row gap-4">
            <button className="flex-1 py-5 bg-black text-white rounded-2xl font-black uppercase text-[12px] tracking-[0.3em] hover:scale-[1.02] transition-transform shadow-xl shadow-black/10">
              Daftarkan Wilayah
            </button>
            <button onClick={onBack} className="px-12 py-5 bg-white border border-neutral-100 rounded-2xl font-black uppercase text-[12px] tracking-[0.2em] text-neutral-400 hover:text-black transition-all">
              Batal
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function EditRTFormView({ rt, onBack }: { rt: any; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto space-y-8 text-left">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-400 hover:text-black transition-all">
          <ChevronRight size={22} className="rotate-180" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-neutral-800 text-black">Edit Data Wilayah</h2>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Wilayah ID: {rt.code}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-neutral-100 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest">Nama RT / Perumahan</label>
            <input type="text" defaultValue={rt.name} className="w-full bg-neutral-50 border-none rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest">Kode Unik Wilayah</label>
            <input type="text" defaultValue={rt.code} className="w-full bg-neutral-50 border-none rounded-2xl p-4 text-sm font-mono outline-none focus:ring-2 focus:ring-purple-100 text-black" />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase text-black tracking-widest border-b border-neutral-50 pb-2">Informasi Lokasi</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-neutral-400 uppercase">Provinsi</label>
              <select className="w-full bg-neutral-50 border-none rounded-xl p-3 text-xs font-bold outline-none text-black cursor-pointer">
                <option>DKI Jakarta</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-neutral-400 uppercase">Kota/Kabupaten</label>
              <select className="w-full bg-neutral-50 border-none rounded-xl p-3 text-xs font-bold outline-none text-black cursor-pointer">
                <option>Jakarta Selatan</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-neutral-400 uppercase">Kecamatan</label>
              <input type="text" defaultValue="Kebayoran Baru" className="w-full bg-neutral-50 border-none rounded-xl p-3 text-xs font-bold outline-none text-black" />
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row gap-4">
          <button className="flex-1 py-4 bg-black text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] hover:scale-[1.02] transition-transform">
            Simpan Perubahan
          </button>
          <button onClick={onBack} className="px-10 py-4 bg-white border border-neutral-100 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] text-neutral-400 hover:text-black">
            Batal
          </button>
        </div>
      </div>
    </motion.div>
  );
}
