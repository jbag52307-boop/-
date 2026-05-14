import { useState } from "react";
import { Header } from "./components/Header";
import { Introduction } from "./components/Introduction";
import { FootAnalysis } from "./components/FootAnalysis";
import { RunningStyleForm } from "./components/RunningStyleForm";
import { Results } from "./components/Results";
import { FootData, RunningStyle, ShoeRecommendation } from "./types";
import { getShoeRecommendations } from "./services/geminiService";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

enum Step {
  INTRO = 'intro',
  FOOT_ANALYSIS = 'foot_analysis',
  RUNNING_STYLE = 'running_style',
  LOADING = 'loading',
  RESULTS = 'results'
}

export default function App() {
  const [step, setStep] = useState<Step>(Step.INTRO);
  const [footData, setFootData] = useState<FootData | null>(null);
  const [runningStyle, setRunningStyle] = useState<RunningStyle | null>(null);
  const [recommendations, setRecommendations] = useState<ShoeRecommendation[]>([]);

  const handleStart = () => setStep(Step.FOOT_ANALYSIS);
  
  const handleFootAnalysis = (data: FootData) => {
    setFootData(data);
    setStep(Step.RUNNING_STYLE);
  };

  const handleRunningStyle = async (data: RunningStyle) => {
    setRunningStyle(data);
    setStep(Step.LOADING);
    
    if (footData) {
      try {
        const results = await getShoeRecommendations(footData, data);
        setRecommendations(results);
        setStep(Step.RESULTS);
      } catch (error) {
        console.error(error);
        setStep(Step.FOOT_ANALYSIS); // Go back on error
      }
    }
  };

  const handleReset = () => {
    setStep(Step.INTRO);
    setFootData(null);
    setRunningStyle(null);
    setRecommendations([]);
  };

  return (
    <main className="min-h-screen bg-dark text-white selection:bg-brand selection:text-dark">
      <Header />
      
      <AnimatePresence mode="wait">
        {step === Step.INTRO && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Introduction onStart={handleStart} />
          </motion.div>
        )}

        {step === Step.FOOT_ANALYSIS && (
          <motion.div
            key="foot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FootAnalysis onNext={handleFootAnalysis} onBack={() => setStep(Step.INTRO)} />
          </motion.div>
        )}

        {step === Step.RUNNING_STYLE && (
          <motion.div
            key="style"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <RunningStyleForm onNext={handleRunningStyle} onBack={() => setStep(Step.FOOT_ANALYSIS)} />
          </motion.div>
        )}

        {step === Step.LOADING && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark flex flex-col items-center justify-center performance-grid"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand/20 blur-2xl animate-pulse rounded-full" />
              <Loader2 className="w-16 h-16 text-brand animate-spin relative z-10" />
            </div>
            <div className="mt-8 text-center space-y-2">
              <div className="text-2xl font-display font-black uppercase italic tracking-wider">퍼포먼스 데이터 분석 중</div>
              <p className="text-gray-500 text-xs uppercase tracking-[0.3em]">AI 모델과 동기화 중...</p>
            </div>
            <div className="mt-12 w-64 h-1 bg-border rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ duration: 3, ease: "easeInOut" }}
                 className="h-full bg-brand"
               />
            </div>
          </motion.div>
        )}

        {step === Step.RESULTS && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Results recommendations={recommendations} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
      
      <footer className="py-12 border-t border-border bg-dark/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-40">
            <span className="font-display font-bold text-sm tracking-tighter italic uppercase">SOLE<span className="text-brand">MATE</span> AI</span>
            <span className="text-[10px] font-sans">© 2024 PERFORMANCE LABS</span>
          </div>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500 font-sans">
            <a href="#" className="hover:text-brand transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-brand transition-colors">이용약관</a>
            <a href="#" className="hover:text-brand transition-colors">문의하기</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

