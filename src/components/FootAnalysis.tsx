import { useState } from "react";
import { motion } from "motion/react";
import { Camera, Ruler, Info, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArchType, FootData } from "../types";

interface FootAnalysisProps {
  onNext: (data: FootData) => void;
  onBack: () => void;
}

export function FootAnalysis({ onNext, onBack }: FootAnalysisProps) {
  const [data, setData] = useState<FootData>({
    lengthCm: 26.5,
    widthCm: 10.2,
    archType: ArchType.MEDIUM
  });
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        simulateAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    // Simulate AI analyzing the foot image for arch type
    setTimeout(() => {
      setIsAnalyzing(false);
      // Randomly assign an arch type for the simulation effect
      const types = [ArchType.LOW, ArchType.MEDIUM, ArchType.HIGH];
      const randomType = types[Math.floor(Math.random() * types.length)];
      setData(prev => ({ ...prev, archType: randomType }));
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-4 bg-dark overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-black uppercase italic mb-1">
                Step 01. <span className="text-brand">신체 분석</span>
              </h2>
              <p className="text-gray-400 text-xs md:text-sm">발의 길이와 형태를 분석합니다.</p>
            </div>
            <div className="text-brand font-mono text-[10px] border border-brand/30 px-2 py-0.5 rounded">Phase: Structural</div>
          </div>

          <div className="bg-surface rounded-2xl p-4 md:p-6 border border-dashed border-border flex flex-col items-center gap-4 text-center relative overflow-hidden">
            {image ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden group">
                <img src={image} alt="Foot scan" className="w-full h-full object-cover" />
                {isAnalyzing && (
                  <motion.div 
                    initial={{ top: "-10%" }}
                    animate={{ top: "110%" }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-brand shadow-[0_0_15px_#DFFF00] z-10"
                  />
                )}
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-dark/40 backdrop-blur-[2px] flex items-center justify-center">
                    <div className="text-brand font-display font-black text-xl italic animate-pulse">ANALYZING ARCH...</div>
                  </div>
                )}
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-dark/80 p-2 rounded-full text-white hover:text-brand"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-dark border border-border flex items-center justify-center text-brand">
                  <Camera className="w-8 h-8" />
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wider text-sm mb-1 font-sans">시각적 분석</div>
                  <p className="text-[10px] text-gray-500">발을 평평한 곳에 두고 위에서 촬영하세요.</p>
                </div>
                <div className="relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    capture="environment"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                  />
                  <Button variant="outline" className="text-[10px] uppercase tracking-widest h-10 border-brand/50 text-brand hover:bg-brand hover:text-dark font-sans relative z-10 pointer-events-none">
                    사진 촬영 및 업로드
                  </Button>
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ring-1 ring-border rounded-2xl p-5 md:p-8 bg-surface/50">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">발 길이 (cm)</Label>
                <div className="relative">
                  <Input 
                    type="number" 
                    step="0.1" 
                    value={isNaN(data.lengthCm) ? "" : data.lengthCm}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setData({ ...data, lengthCm: isNaN(val) ? 0 : val });
                    }}
                    className="h-12 bg-dark border-border rounded-none focus:ring-brand font-mono text-lg" 
                  />
                  <Ruler className="absolute right-3 top-3.5 w-5 h-5 text-gray-600" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">발 너비 (cm)</Label>
                <div className="relative">
                  <Input 
                    type="number" 
                    step="0.1" 
                    value={isNaN(data.widthCm) ? "" : data.widthCm}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setData({ ...data, widthCm: isNaN(val) ? 0 : val });
                    }}
                    className="h-12 bg-dark border-border rounded-none focus:ring-brand font-mono text-lg" 
                  />
                  <Ruler className="absolute right-3 top-3.5 w-5 h-5 text-gray-600 rotate-90" />
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">아치 형태</Label>
                <Tabs 
                  value={data.archType} 
                  onValueChange={(val) => setData({ ...data, archType: val as ArchType })}
                  className="w-full"
                >
                  <TabsList className="grid grid-cols-3 bg-dark h-12 p-1 border border-border">
                    <TabsTrigger value={ArchType.LOW} className="text-[10px] uppercase data-[state=active]:bg-brand data-[state=active]:text-dark">Flat</TabsTrigger>
                    <TabsTrigger value={ArchType.MEDIUM} className="text-[10px] uppercase data-[state=active]:bg-brand data-[state=active]:text-dark">Neutral</TabsTrigger>
                    <TabsTrigger value={ArchType.HIGH} className="text-[10px] uppercase data-[state=active]:bg-brand data-[state=active]:text-dark">High</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="p-4 bg-brand/5 border border-brand/20 rounded-md">
                <div className="flex gap-2 items-start text-xs text-gray-400 leading-snug">
                  <Info className="w-4 h-4 text-brand shrink-0" />
                  <p>AI 분석 결과 {data.archType === ArchType.LOW ? '평발(Low)' : data.archType === ArchType.MEDIUM ? '정상(Medium)' : '요족(High)'} 형태가 감지되었습니다. 원하신다면 직접 수정도 가능합니다.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 pt-6">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="flex-1 h-12 uppercase font-bold border-border rounded-none font-sans"
            >
              이전으로
            </Button>
            <Button 
              disabled={isAnalyzing}
              onClick={() => onNext(data)}
              className="flex-1 h-12 uppercase font-bold bg-brand text-dark hover:bg-white rounded-none font-sans disabled:opacity-50"
            >
              {isAnalyzing ? "분석 대기 중..." : "스타일 분석하기"}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
