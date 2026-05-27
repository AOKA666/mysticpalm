'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Star, ChevronRight, Share2, FileText } from 'lucide-react';
import { usePalmStore } from '@/stores/palmStore';
import Button from '@/components/ui/Button';

export default function ResultPage() {
  const router = useRouter();
  const { analysisResult, imageUrl, generateResult } = usePalmStore();
  const [activeLine, setActiveLine] = useState<string | null>(null);

  useEffect(() => {
    if (!analysisResult) {
      if (imageUrl) {
        generateResult();
      } else {
        router.replace('/upload/');
      }
    }
  }, [analysisResult, imageUrl, generateResult, router]);

  if (!analysisResult) {
    return (
      <div className="py-20 text-center">
        <div className="w-10 h-10 border-3 border-mystic-800 border-t-gold-400 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-silver-300">生成结果中...</p>
      </div>
    );
  }

  const { lines, overallScore } = analysisResult;

  return (
    <div className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-2xl font-bold text-star-50">分析完成！</h1>
        <p className="text-silver-300 text-sm mt-1">以下是你的手相分析结果</p>
        <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mystic-800/60 border border-nebula">
          <span className="text-gold-400 text-2xl font-display font-bold">{overallScore}</span>
          <span className="text-dust-400 text-sm">综合评分</span>
        </div>
      </motion.div>

      {/* Palm thumbnail with lines */}
      <motion.div
        className="relative w-48 h-64 mx-auto rounded-2xl overflow-hidden border border-nebula mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {imageUrl && (
          <img src={imageUrl} alt="手掌" className="w-full h-full object-cover" />
        )}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 440">
          {lines.map((line, i) => {
            const paths: Record<string, string> = {
              life: 'M 120 400 Q 90 300 110 220 T 140 120',
              wisdom: 'M 60 180 Q 120 220 180 200 T 260 180',
              love: 'M 50 100 Q 100 80 160 90 T 270 110',
              career: 'M 160 420 L 165 300 L 160 200',
              wealth: 'M 220 300 L 225 250 L 235 220',
            };
            const isActive = activeLine === line.id;
            const isDimmed = activeLine && activeLine !== line.id;
            return (
              <motion.path
                key={line.id}
                d={paths[line.id] || ''}
                fill="none"
                stroke={line.color}
                strokeWidth={isActive ? 3.5 : 2.5}
                strokeLinecap="round"
                strokeDasharray={1000}
                initial={{ strokeDashoffset: 1000 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1, delay: i * 0.2, ease: 'easeOut' }}
                style={{ opacity: isDimmed ? 0.2 : 1 }}
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Line score cards */}
      <div className="space-y-3">
        {lines.map((line, i) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            onClick={() => setActiveLine(activeLine === line.id ? null : line.id)}
            className={`rounded-xl bg-gradient-to-br from-mystic-900/60 to-space-950/80 border p-4 flex items-center gap-4 cursor-pointer transition-all ${
              activeLine === line.id ? 'border-gold-400/50 shadow-card-hover' : 'border-nebula'
            }`}
          >
            <div className="w-1 h-10 rounded-full" style={{ backgroundColor: line.color }} />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-star-50">{line.name}</h3>
              <p className="text-xs text-silver-300 mt-0.5 truncate">{line.brief}</p>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className={`w-4 h-4 ${
                    j < line.score ? 'text-gold-400 fill-gold-400' : 'text-dust-500'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3">
        <Button variant="secondary" fullWidth onClick={() => router.push('/report/')} icon={<FileText className="w-4 h-4" />}>
          查看完整报告
        </Button>
        <Button variant="primary" fullWidth onClick={() => router.push('/share/')} icon={<Share2 className="w-4 h-4" />}>
          生成分享卡片
        </Button>
      </div>
    </div>
  );
}
