import { motion } from 'motion/react';
import { User, Heart, Settings, Bell, Shield, LogOut, Camera } from 'lucide-react';

export default function ProfilePage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 space-y-8"
    >
      <section className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-[2rem] overflow-hidden border-4 border-white editorial-shadow">
            <img 
              src="https://picsum.photos/seed/couple-profile/400/400" 
              alt="Couple" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute -bottom-2 -right-2 bg-rose-400 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-all">
            <Camera size={18} />
          </button>
        </div>
        <div className="text-center">
          <h2 className="font-headline text-2xl font-bold text-zinc-800">Amethyst & Rose</h2>
          <p className="text-zinc-400 text-sm font-semibold uppercase tracking-widest">Desde 12 de Junho, 2018</p>
        </div>
      </section>

      <section className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="p-4 space-y-1">
          <button className="w-full flex items-center justify-between p-4 hover:bg-rose-50 rounded-2xl transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-400">
                <Heart size={20} />
              </div>
              <span className="font-semibold text-zinc-700">Nossa História</span>
            </div>
            <Settings size={18} className="text-zinc-300 group-hover:text-rose-300 transition-colors" />
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-rose-50 rounded-2xl transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-400">
                <Bell size={20} />
              </div>
              <span className="font-semibold text-zinc-700">Notificações</span>
            </div>
            <Settings size={18} className="text-zinc-300 group-hover:text-rose-300 transition-colors" />
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-rose-50 rounded-2xl transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-400">
                <Shield size={20} />
              </div>
              <span className="font-semibold text-zinc-700">Privacidade</span>
            </div>
            <Settings size={18} className="text-zinc-300 group-hover:text-rose-300 transition-colors" />
          </button>
        </div>
      </section>

      <button className="w-full flex items-center justify-center gap-2 p-5 text-rose-400 font-bold hover:bg-rose-100 rounded-3xl transition-colors">
        <LogOut size={20} />
        Sair da Conta
      </button>

      <div className="text-center opacity-20 select-none pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Amethyst Rose v1.0</p>
      </div>
    </motion.div>
  );
}
