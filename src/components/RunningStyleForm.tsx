import { useState } from "react";
import { motion } from "motion/react";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { LandingStyle, RunningStyle, SurfaceType } from "../types";

interface RunningStyleFormProps {
  onNext: (data: RunningStyle) => void;
  onBack: () => void;
}

export function RunningStyleForm({ onNext, onBack }: RunningStyleFormProps) {
  const [data, setData] = useState<RunningStyle>({
    weeklyDistanceKm: 20,
    paceMinKm: 6.0,
    landingStyle: LandingStyle.MIDFOOT,
    surface: SurfaceType.ROAD
  });

  return (
    <div className="min-h-screen pt-24 pb-32 px-4 bg-dark overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="space-y-8 md:space-y-12"
        >
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-black uppercase italic mb-1">
                Step 02. <span className="text-brand">주행 기술</span>
              </h2>
              <p className="text-gray-400 text-xs md:text-sm">러닝 스타일과 환경을 확인합니다.</p>
            </div>
            <div className="text-brand font-mono text-[10px] border border-brand/30 px-2 py-0.5 rounded">Phase: Dynamic</div>
          </div>

          <div className="space-y-8 md:space-y-12 bg-surface/50 border border-border p-5 md:p-8 rounded-2xl">
            <div className="space-y-6">
              <div className="flex justify-between">
                <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">주간 러닝 거리</Label>
                <div className="text-brand font-mono font-bold">{data.weeklyDistanceKm} KM</div>
              </div>
              <Slider 
                value={[data.weeklyDistanceKm]} 
                onValueChange={(val) => {
                  const num = Array.isArray(val) ? val[0] : val;
                  setData({...data, weeklyDistanceKm: num});
                }}
                max={150} 
                step={5} 
                className="[&_.relative]:bg-border [&_[role=slider]]:bg-brand"
              />
            </div>

            <div className="space-y-6">
              <div className="flex justify-between">
                <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">평균 페이스</Label>
                <div className="text-brand font-mono font-bold">{data.paceMinKm} MIN/KM</div>
              </div>
              <Slider 
                value={[data.paceMinKm]} 
                onValueChange={(val) => {
                  const num = Array.isArray(val) ? val[0] : val;
                  setData({...data, paceMinKm: num});
                }}
                min={3}
                max={10} 
                step={0.1} 
                className="[&_.relative]:bg-border [&_[role=slider]]:bg-brand"
              />
            </div>

            <div className="space-y-4">
              <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">착지 스타일</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[LandingStyle.HEEL, LandingStyle.MIDFOOT, LandingStyle.FOREFOOT].map((style) => (
                  <button
                    key={style}
                    onClick={() => setData({...data, landingStyle: style})}
                    className={`h-24 p-4 border flex flex-col items-center justify-center gap-2 transition-all ${
                      data.landingStyle === style 
                      ? "border-brand bg-brand/10 text-brand" 
                      : "border-border bg-dark text-gray-500 hover:border-brand/40"
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">{style}</span>
                    <div className="w-8 h-1 bg-current opacity-20" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-[10px] uppercase tracking-widest text-gray-500 font-sans">주요 주행 환경</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[SurfaceType.ROAD, SurfaceType.TRAIL, SurfaceType.TRACK].map((surface) => (
                  <button
                    key={surface}
                    onClick={() => setData({...data, surface: surface})}
                    className={`h-12 border transition-all text-[10px] font-bold uppercase tracking-widest ${
                      data.surface === surface 
                      ? "border-brand bg-brand/10 text-brand" 
                      : "border-border bg-dark text-gray-500 hover:border-brand/40"
                    }`}
                  >
                    {surface}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-8">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="flex-1 h-12 uppercase font-bold border-border rounded-none font-sans"
            >
              이전으로
            </Button>
            <Button 
              onClick={() => onNext(data)}
              className="flex-1 h-12 uppercase font-bold bg-brand text-dark hover:bg-white rounded-none shadow-[0_0_20px_rgba(223,255,0,0.3)] font-sans"
            >
              추천 신발 확인하기
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
