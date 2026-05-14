import { motion } from "motion/react";
import { ShoeRecommendation } from "../types";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Check, Info, RefreshCw, Star, Zap, ExternalLink } from "lucide-react";

interface ResultsProps {
  recommendations: ShoeRecommendation[];
  onReset: () => void;
}

export function Results({ recommendations, onReset }: ResultsProps) {
  const getShoeImage = (shoe: ShoeRecommendation) => {
    // Priority 1: Use specific keyword from AI if available
    const keyword = shoe.imageUrl || `${shoe.brand} ${shoe.model} running shoe`;
    return `https://loremflickr.com/800/600/running,shoe,${encodeURIComponent(keyword)}/all`;
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-4 bg-dark performance-grid overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="space-y-10"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="inline-block px-2 py-0.5 bg-brand text-dark text-[8px] font-black uppercase tracking-widest mb-2 font-sans">최종 분석 리포트</div>
              <h2 className="text-4xl md:text-5xl font-display font-black uppercase italic">
                AI <span className="text-brand">추천 결과</span>
              </h2>
              <p className="text-gray-400 text-sm mt-2">당신의 데이터에 기반한 최적의 매칭 결과입니다.</p>
            </div>
            <Button 
              variant="outline" 
              onClick={onReset}
              className="h-10 border-brand/50 text-brand hover:bg-brand hover:text-dark uppercase font-bold text-xs gap-2 rounded-none font-sans"
            >
              <RefreshCw className="w-3 h-3" />
              다시 분석하기
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((shoe, idx) => (
              <motion.div
                key={`${shoe.brand}-${shoe.model}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-br from-brand to-transparent opacity-0 group-hover:opacity-20 transition-opacity blur rounded-2xl" />
                <div className="relative h-full flex flex-col bg-surface border border-border overflow-hidden rounded-2xl">
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 mr-2">
                        <div className="text-[10px] uppercase font-bold text-brand tracking-widest font-mono font-sans mb-1">순위 {idx + 1}</div>
                        <h3 className="text-xl font-display font-black uppercase italic leading-tight">{shoe.brand}</h3>
                        <p className="text-xs font-medium text-gray-400 line-clamp-1">{shoe.model}</p>
                      </div>
                      <div className="flex flex-col items-end shrink-0">
                        <div className="text-xl font-display font-black text-brand italic">{shoe.matchScore}%</div>
                        <div className="text-[7px] uppercase tracking-widest text-gray-500 font-sans">적합 지수</div>
                      </div>
                    </div>
                    
                    <div className="h-44 bg-dark/50 rounded-xl flex items-center justify-center overflow-hidden border border-border group-hover:border-brand/40 transition-colors relative">
                       <img 
                          src={getShoeImage(shoe)} 
                          alt={shoe.model}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop";
                          }}
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
                       <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center">
                          <span className="text-[7px] font-mono text-brand uppercase tracking-widest">{shoe.brand} Performance Lab</span>
                       </div>
                    </div>

                    <div className="text-xs leading-relaxed text-gray-400 h-24 overflow-y-auto custom-scrollbar pr-2">
                       {shoe.reason}
                    </div>

                    <div className="space-y-2">
                       <div className="text-[8px] uppercase font-bold tracking-widest text-gray-500 font-sans">주요 특징</div>
                       <div className="flex flex-wrap gap-1.5">
                          {shoe.pros.map(pro => (
                            <Badge key={pro} variant="secondary" className="bg-dark text-[8px] uppercase border-border rounded-none px-2 py-0.5 text-gray-300">
                              {pro}
                            </Badge>
                          ))}
                       </div>
                    </div>
                  </div>

                  <div className="mt-auto border-t border-border">
                    <a 
                      href={shoe.officialLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center h-14 bg-brand/5 hover:bg-brand hover:text-dark transition-all text-[11px] font-bold uppercase tracking-widest font-sans"
                    >
                      공식 브랜드 스토어 이동 <ExternalLink className="ml-2 w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm">
             <div className="bg-surface rounded-2xl p-6 md:p-8 border border-border">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                      <Check className="w-6 h-6" />
                   </div>
                   <h4 className="text-xl font-display uppercase font-bold italic font-sans">당신을 위한 <span className="text-brand">전문가 팁</span></h4>
                </div>
                <ul className="space-y-4">
                   {recommendations[0]?.tips.map((tip, i) => (
                     <li key={i} className="flex gap-3 text-gray-400 text-xs">
                        <span className="text-brand font-bold shrink-0">{i+1}.</span>
                        {tip}
                     </li>
                   ))}
                </ul>
                <div className="mt-8 text-[10px] text-gray-600 font-mono uppercase">Source: Performance Lab AI Analysis V2.1</div>
             </div>

             <div className="bg-brand rounded-2xl p-6 md:p-8 text-dark relative overflow-hidden group min-h-[250px]">
                <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform">
                   <Zap className="w-64 h-64 fill-dark" />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                   <div className="inline-block px-2 py-0.5 bg-dark text-white text-[8px] font-black uppercase tracking-widest mb-4 w-fit">Community Insight</div>
                   <h4 className="text-2xl md:text-3xl font-display font-black uppercase italic leading-tight mb-4">
                      Join the <br /> Performance <br /> Revolution.
                   </h4>
                   <p className="text-xs font-bold uppercase tracking-wider mb-8 opacity-80">전 세계 12만 명의 러너들과 함께하세요.</p>
                   <Button variant="default" className="mt-auto h-12 rounded-none bg-dark text-white hover:bg-white hover:text-dark uppercase font-bold text-xs tracking-widest">
                      멤버십 가입하기
                   </Button>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
