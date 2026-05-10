import { motion } from "motion/react";
import { Search, Upload, Settings, LogOut, ChevronRight } from "lucide-react";

export function KelolaAdminRTView({ onEditAdmin }: { onEditAdmin: (user: any) => void }) {
  const handleRevoke = (name: string) => {
    if (confirm(`Apakah Anda yakin ingin menonaktifkan akses untuk ${name}?`)) {
      alert(`Akses untuk ${name} telah dinonaktifkan.`);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 text-left">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <h2 className="text-2xl font-bold text-neutral-800 text-black text-left">Kelola User Admin RT</h2>
        <div className="flex space-x-4 text-left">
          <button className="flex items-center space-x-2 bg-white border border-neutral-100 px-6 py-3 rounded-full font-bold uppercase text-[10px] tracking-widest shadow-sm text-black">
            <Upload size={16} />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden text-left">
        <div className="p-6 border-b border-neutral-50 flex flex-col md:flex-row justify-between gap-4 text-left">
          <div className="relative group flex-1 max-w-md text-left">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input type="text" placeholder="Cari nama atau email admin..." className="pl-12 pr-6 py-2.5 bg-neutral-50 rounded-xl text-xs font-medium w-full outline-none text-black" />
          </div>
          <div className="flex space-x-2 text-left">
             <button className="px-4 py-2 bg-neutral-50 text-neutral-500 rounded-xl text-xs font-bold uppercase hover:bg-neutral-100">Filter RT</button>
             <button className="px-4 py-2 bg-neutral-50 text-neutral-500 rounded-xl text-xs font-bold uppercase hover:bg-neutral-100">Urutkan</button>
          </div>
        </div>

        <div className="overflow-x-auto text-left">
          <table className="w-full text-left">
            <thead className="text-left">
              <tr className="bg-neutral-50/50 text-left">
                <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Admin Name</th>
                <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Penempatan</th>
                <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Kontak</th>
                <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-left">Terdaftar</th>
                <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50 text-left">
              {[1, 2, 3, 4, 5].map(i => {
                const admin = {
                  id: i,
                  name: `Admin Utama RT 0${i}`,
                  rt: `RT 0${i} (Cluster Damai)`,
                  email: `admin0${i}@rukunrt.com`,
                  phone: `+62 812-3456-78${i}`,
                  joined: `1${i} Januari 2024`
                };
                return (
                  <tr key={i} className="hover:bg-neutral-50/30 transition-colors text-left">
                    <td className="px-8 py-5 text-left">
                      <div className="flex items-center space-x-3 text-left">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs uppercase shadow-sm">A0{i}</div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-black">{admin.name}</p>
                          <p className="text-[10px] text-neutral-400">UID: 2024-USR-00{i}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm font-medium text-black text-left">{admin.rt}</td>
                    <td className="px-8 py-5 text-left">
                      <p className="text-xs font-bold text-black">{admin.email}</p>
                      <p className="text-[10px] text-neutral-400">{admin.phone}</p>
                    </td>
                    <td className="px-8 py-5 text-xs text-neutral-500 text-left">{admin.joined}</td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end space-x-2 text-left">
                         <button 
                            onClick={() => onEditAdmin(admin)}
                            className="p-2 text-neutral-400 hover:text-purple-600 transition-colors bg-white hover:shadow-md rounded-xl border border-transparent hover:border-purple-100"
                         >
                            <Settings size={18} />
                         </button>
                         <button 
                            onClick={() => handleRevoke(admin.name)}
                            className="p-2 text-neutral-400 hover:text-red-500 transition-colors bg-white hover:shadow-md rounded-xl border border-transparent hover:border-red-100"
                         >
                            <LogOut size={18} className="rotate-90" />
                         </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

export function EditAdminFormView({ admin, onBack }: { admin: any; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto space-y-8 text-left pb-20">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-400 hover:text-black transition-all">
          <ChevronRight size={22} className="rotate-180" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-neutral-800 text-black">Pengaturan Akun Admin</h2>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">UID: 2024-USR-00{admin.id}</p>
        </div>
      </div>

      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-neutral-100 space-y-12">
        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-neutral-50 pb-10">
          <div className="w-24 h-24 rounded-3xl bg-purple-100 flex items-center justify-center text-purple-600 font-black text-2xl shadow-inner">
            A0{admin.id}
          </div>
          <div className="text-center md:text-left space-y-1">
            <h3 className="text-xl font-black text-black">{admin.name}</h3>
            <p className="text-xs font-bold text-purple-600 uppercase tracking-widest">{admin.rt}</p>
            <p className="text-[10px] text-neutral-400 font-medium">Terdaftar sejak {admin.joined}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Update Nama Lengkap</label>
            <input type="text" defaultValue={admin.name} className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Email Address</label>
            <input type="email" defaultValue={admin.email} className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Nomor Telepon</label>
            <input type="text" defaultValue={admin.phone} className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-100 text-black" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-neutral-400 tracking-widest block">Ganti Penempatan RT</label>
            <select className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-xs font-bold outline-none text-black cursor-pointer appearance-none">
              <option>{admin.rt}</option>
              <option>RT 02 (Cluster Damai)</option>
              <option>RT 03 (Cluster Damai)</option>
            </select>
          </div>
        </div>

        <div className="space-y-6 pt-4 text-left">
           <h4 className="text-[10px] font-black uppercase text-red-500 tracking-[0.2em] mb-4">Zona Berbahaya</h4>
           <div className="p-6 bg-red-50 rounded-3xl border border-red-100 flex flex-col md:flex-row justify-between items-center gap-4 text-left">
              <div>
                 <p className="text-xs font-black text-red-800">Reset Password Admin</p>
                 <p className="text-[10px] text-red-600/70 font-medium">Kirimkan link reset password ke email admin yang bersangkutan.</p>
              </div>
              <button className="px-6 py-2 bg-white text-red-600 border border-red-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm">
                Kirim Reset
              </button>
           </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 pt-4 text-left">
          <button className="flex-1 py-5 bg-black text-white rounded-2xl font-black uppercase text-[12px] tracking-[0.2em] shadow-xl shadow-black/10 hover:scale-[1.01] transition-transform">
            Update Identitas Admin
          </button>
          <button onClick={onBack} className="px-10 py-5 bg-white border border-neutral-100 rounded-2xl font-black uppercase text-[12px] tracking-[0.2em] text-neutral-400 hover:text-black">
            Batal
          </button>
        </div>
      </div>
    </motion.div>
  );
}
