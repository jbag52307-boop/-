import { motion } from "motion/react";
import { Zap } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-border p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Zap className="text-brand w-6 h-6 fill-brand" />
          <span className="font-display font-bold text-xl tracking-tighter italic">SOLE<span className="text-brand">MATE</span> AI</span>
        </motion.div>
        
        <nav className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium opacity-60">
          <a href="#" className="hover:text-brand transition-colors font-sans">기술력</a>
          <a href="#" className="hover:text-brand transition-colors font-sans">브랜드</a>
          <a href="#" className="hover:text-brand transition-colors font-sans">커뮤니티</a>
        </nav>
        
        <div className="text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 border border-brand/30 rounded-full text-brand">
          라이브 분석 모드
        </div>
      </div>
    </header>
  );
}
