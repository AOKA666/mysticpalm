'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { usePalmStore } from '@/stores/palmStore';

const steps = [
  { label: '正在扫描手掌轮廓...', sub: '检测到掌纹边缘...' },
  { label: '正在识别手纹特征点...', sub: '已定位 8 个关键特征点' },
  { label: '正在解析生命线...', sub: '' },
  { label: '正在生成运势报告...', sub: '情感指数计算中...' },
];

export default function AnalyzingPage() {
  const router = useRouter();
  const { imageUrl, generateResult } = usePalmStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [markers, setMarkers] = useState<{ x: number; y: number; delay: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!imageUrl) {
      router.replace('/upload/');
      return;
    }

    // Generate random markers for step 2
    const m = Array.from({ length: 8 }, (_, i) => ({
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      delay: i * 0.15,
    }));
    setMarkers(m);

    const timers: NodeJS.Timeout[] = [];

    timers.push(
      setTimeout(() => setCurrentStep(1), 2000),
      setTimeout(() => setCurrentStep(2), 4000),
      setTimeout(() => setCurrentStep(3), 7000),
      setTimeout(() => {
        generateResult();
        router.push('/result/');
      }, 9500)
    );

    return () => timers.forEach(clearTimeout);
  }, [imageUrl, router, generateResult]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentStep === 3) {
      interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            return 100;
          }
          return p + 2;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [currentStep]);

  if (!imageUrl) return null;

  return (
    <div className="py-8 flex flex-col items-center">
      {/* Steps */}
      <div className="flex items-center gap-3 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
              i < currentStep
                ? 'bg-gold-400 scale-100'
                : i === currentStep
                ? 'bg-gold-400 scale-125 shadow-glow'
                : 'bg-dust-500/40 scale-100'
            }`}
          />
        ))}
      </div>

      {/* Scan area */}
      <div className="relative w-[280px] h-[380px] sm:w-[320px] sm:h-[440px] mx-auto rounded-2xl overflow-hidden border border-nebula shadow-card">
        <img
          src={imageUrl}
          alt="手掌"
          className="w-full h-full object-cover"
          style={{ transform: `rotate(${(usePalmStore.getState().imageRotation)}deg)` }}
        />

        {/* Scan line */}
        {currentStep < 3 && (
          <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-glow animate-scan-line" />
        )}

        {/* Markers */}
        {currentStep >= 1 &&
          markers.map((m, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-gold-400 shadow-glow"
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: m.delay, duration: 0.3 }}
            />
          ))}

        {/* Line overlays */}
        {currentStep >= 2 && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 440">
            <motion.path
              d="M 120 400 Q 90 300 110 220 T 140 120"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={1000}
              initial={{ strokeDashoffset: 1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <motion.path
              d="M 60 180 Q 120 220 180 200 T 260 180"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={1000}
              initial={{ strokeDashoffset: 1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            />
            <motion.path
              d="M 50 100 Q 100 80 160 90 T 270 110"
              fill="none"
              stroke="#F472B6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={1000}
              initial={{ strokeDashoffset: 1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
            />
          </svg>
        )}
      </div>

      {/* Status text */}
      <motion.div
        className="mt-8 text-center"
        key={currentStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-gold-400 text-lg font-medium">{steps[currentStep].label}</p>
        {steps[currentStep].sub && (
          <p className="text-silver-300 text-sm mt-1">{steps[currentStep].sub}</p>
        )}
      </motion.div>

      {/* Progress bar */}
      {currentStep === 3 && (
        <div className="w-full max-w-xs mt-6">
          <div className="h-1.5 rounded-full bg-mystic-900 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gold-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Skip */}
      <button
        onClick={() => {
          generateResult();
          router.push('/result/');
        }}
        className="mt-8 text-dust-400 text-xs hover:text-silver-300 transition-colors"
      >
        跳过动画
      </button>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
