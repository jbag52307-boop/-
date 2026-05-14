import { motion } from "motion/react";
import { ArrowRight, Ruler, Activity, Award } from "lucide-react";
import { Button } from "./ui/button";

interface IntroductionProps {
  onStart: () => void;
}

export function Introduction({ onStart }: IntroductionProps) {
  return (
    <div className="min-h-screen pt-24 pb-32 px-4 md:px-6 performance-grid overflow-y-auto">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <div className="inline-block px-3 py-1 bg-brand text-dark font-bold text-[10px] uppercase tracking-widest mb-4 md:mb-6 rounded-sm font-sans">
            AI 기반 퍼포먼스 분석
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-6 md:mb-8 uppercase italic">
            당신의 <br />
            <span className="text-brand">완벽한</span> 페이스.
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-lg mb-8 md:mb-10 leading-relaxed">
            데이터로 최적화된 러닝 경험을 시작하세요. 
            당신의 발 형태와 주행 스타일을 AI가 분석하여 가장 적합한 러닝화를 추천합니다.
          </p>
          
          <Button 
            onClick={onStart}
            size="lg" 
            className="w-full md:w-auto group h-16 px-8 rounded-none bg-brand text-dark hover:bg-white font-bold text-lg uppercase transition-all"
          >
            시작하기
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Button>
          
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-16">
            <div className="space-y-2">
              <Ruler className="text-brand w-4 h-4 md:w-5 md:h-5" />
              <div className="font-bold text-xs md:text-sm">3D Foot Map</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Precision analysis</p>
            </div>
            <div className="space-y-2">
              <Activity className="text-brand w-4 h-4 md:w-5 md:h-5" />
              <div className="font-bold text-xs md:text-sm">Gait Track</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Style analytics</p>
            </div>
            <div className="space-y-2">
              <Award className="text-brand w-4 h-4 md:w-5 md:h-5" />
              <div className="font-bold text-xs md:text-sm">Top Brands</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Curated match</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center order-1 lg:order-2 mt-8 lg:mt-0"
        >
          <div className="absolute inset-0 bg-brand/10 rounded-full blur-[60px] md:blur-[100px] animate-pulse" />
          <motion.div 
             animate={{ y: [0, -15, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="relative z-10 w-full flex justify-center"
          >
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop" 
              alt="Performance Running Shoe"
              className="w-4/5 md:w-full max-w-md drop-shadow-[0_0_30px_rgba(223,255,0,0.3)] md:drop-shadow-[0_0_50px_rgba(223,255,0,0.4)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
