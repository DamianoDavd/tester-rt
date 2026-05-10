import { motion } from "motion/react";
import { StatCardProps, SidebarLinkProps } from "../types";

export function SidebarLink({ icon, label, active, onClick }: SidebarLinkProps) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-6 py-3.5 rounded-2xl transition-all duration-300 group ${
        active 
          ? "bg-purple-600 text-white shadow-lg shadow-purple-100" 
          : "text-neutral-400 hover:bg-neutral-50 hover:text-black"
      }`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110 opacity-70 group-hover:opacity-100'}`}>{icon}</div>
      <span className={`text-[10px] font-black uppercase tracking-widest ${active ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>{label}</span>
    </button>
  );
}

export function StatCard({ icon, title, value, sub, color }: StatCardProps) {
  const colors = {
    purple: "bg-purple-50 text-purple-600",
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    pink: "bg-pink-50 text-pink-600",
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col justify-between"
    >
      <div className={`w-12 h-12 rounded-2xl ${colors[color]} flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest mb-1">{title}</p>
        <div className="flex items-baseline space-x-2">
          <h4 className="text-2xl font-black text-black">{value}</h4>
          <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-tighter">{sub}</span>
        </div>
      </div>
    </motion.div>
  );
}
