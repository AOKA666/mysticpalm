'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Download, Share2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { usePalmStore } from '@/stores/palmStore';
import MiniRadar from '@/components/MiniRadar';
import html2canvas from 'html2canvas';

export default function SharePage() {
  const router = useRouter();
  const { analysisResult } = usePalmStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  useEffect(() => {
    if (!analysisResult) {
      router.replace('/upload/');
    }
  }, [analysisResult, router]);

  useEffect(() => {
    const timer = setTimeout(() => setGenerated(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!analysisResult) return null;

  const { overallScore, dimensions, fortuneQuote } = analysisResult;

  const saveImage = async () => {
    if (!cardRef.current) return;
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = `mysticpalm-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const shareNative = async () => {
    if (!cardRef.current) return;
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
      });
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'mysticpalm.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'MysticPalm AI 手相分析',
            text: `我的 AI 手相分析综合评分 ${overallScore} 分！快来测测你的手相吧～`,
            files: [file],
          });
        } else {
          saveImage();
        }
      }, 'image/png');
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-2xl font-bold text-star-50">分享卡片</h1>
        <p className="text-silver-300 text-sm mt-1">保存或分享你的手相分析结果</p>
      </motion.div>

      {/* Card Preview */}
      <div className="flex justify-center mb-6">
        <div
          ref={cardRef}
          className="w-full max-w-sm aspect-[4/5] rounded-[20px] p-6 bg-gradient-to-br from-mystic-900 via-space-900 to-black border-2 border-gold-400/30 relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-mystic-500/5 rounded-full blur-2xl" />

          <div className="relative z-10 flex flex-col items-center h-full">
            <motion.div
              className="flex items-center gap-2 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-xs tracking-widest">MYSTICPALM · AI 手相分析</span>
            </motion.div>

            <motion.div
              className="text-6xl font-display font-bold text-gold-400 my-2"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.35 }}
            >
              {overallScore}<span className="text-2xl">分</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <MiniRadar data={dimensions} size={120} />
            </motion.div>

            <div className="mt-auto text-center w-full">
              <motion.p
                className="text-silver-300 text-sm italic leading-relaxed px-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                "{fortuneQuote}"
              </motion.p>
              <motion.p
                className="text-dust-400 text-xs mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                mysticpalm.vercel.app
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <motion.div
        className="flex gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: generated ? 1 : 0 }}
        transition={{ delay: 0.3 }}
      >
        <Button
          variant="secondary"
          fullWidth
          onClick={saveImage}
          loading={isGenerating}
          icon={<Download className="w-4 h-4" />}
        >
          保存图片
        </Button>
        <Button variant="primary" fullWidth onClick={shareNative} icon={<Share2 className="w-4 h-4" />}>
          直接分享
        </Button>
      </motion.div>

      {!generated && (
        <p className="text-center text-dust-400 text-xs mt-4">正在生成卡片...</p>
      )}
    </div>
  );
}
