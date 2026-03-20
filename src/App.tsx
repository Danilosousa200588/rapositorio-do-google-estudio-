import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Wallet, 
  Image as ImageIcon, 
  MessageSquare, 
  PlayCircle, 
  User, 
  GraduationCap, 
  Heart
} from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// Pages
import HomePage from './pages/HomePage';
import FinancePage from './pages/FinancePage';
import GalleryPage from './pages/GalleryPage';
import ChatPage from './pages/ChatPage';
import VideosPage from './pages/VideosPage';
import QuizPage from './pages/QuizPage';
import ProfilePage from './pages/ProfilePage';

function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/finance', icon: Wallet, label: 'Finanças' },
    { path: '/gallery', icon: ImageIcon, label: 'Galeria' },
    { path: '/chat', icon: MessageSquare, label: 'Chat' },
    { path: '/videos', icon: PlayCircle, label: 'Vídeos' },
    { path: '/quizzes', icon: GraduationCap, label: 'Quizzes' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-rose-100 px-2 py-3 z-50 rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300",
                isActive ? "text-rose-400 scale-110" : "text-zinc-400 hover:text-rose-300"
              )}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-semibold uppercase tracking-wider">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="w-1 h-1 bg-rose-400 rounded-full mt-0.5"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen pb-24 bg-rose-50">
        <header className="sticky top-0 z-40 bg-rose-50/80 backdrop-blur-md px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Heart className="text-rose-400 fill-rose-400" size={24} />
            <h1 className="font-headline italic text-2xl font-bold text-rose-400">Amethyst Rose</h1>
          </Link>
          <Link to="/profile" className="w-10 h-10 rounded-full overflow-hidden border-2 border-rose-200">
            <img 
              src="https://picsum.photos/seed/couple/100/100" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </Link>
        </header>

        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/quizzes" element={<QuizPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </AnimatePresence>

        <BottomNav />
      </div>
    </Router>
  );
}
