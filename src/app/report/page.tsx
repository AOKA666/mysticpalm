'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Activity, Heart, Briefcase, Coins, Share2, RotateCcw, Hash, Palette, Compass } from 'lucide-react';
import { usePalmStore } from '@/stores/palmStore';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import MiniRadar from '@/components/MiniRadar';

const dimIcons: Record<string, React.ReactNode> = {
  '健康': <Activity className="w-4 h-4" />,
  '爱情': <Heart className="w-4 h-4" />,
  '事业': <Briefcase className="w-4 h-4" />,
  '财富': <Coins className="w-4 h-4" />,
};

export default function ReportPage() {
  const router = useRouter();
  const { analysisResult, reset } = usePalmStore();

  useEffect(() => {
    if (!analysisResult) {
      router.replace('/upload/');
    }
  }, [analysisResult, router]);

  if (!analysisResult) return null;

  const { dimensions, overallScore, overallFortune, luckyNumber, luckyColor, luckyDirection, fortuneQuote } = analysisResult;

  return (
    <div className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-2xl font-bold text-star-50">详细报告</h1>
        <p className="text-silver-300 text-sm mt-1">{new Date().toLocaleDateString('zh-CN')}</p>
      </motion.div>

      {/* Radar + Overall */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="flex items-center justify-center">
          <MiniRadar data={dimensions} size={240} />
        </Card>
        <Card>
          <div className="text-center md:text-left">
            <span className="text-dust-400 text-xs">综合评分</span>
            <div className="text-5xl font-display font-bold text-gold-400 mt-1">{overallScore}<span className="text-xl text-dust-400">分</span></div>
            <p className="text-star-50 text-base leading-relaxed mt-4">{overallFortune}</p>
          </div>
        </Card>
      </div>

      {/* Dimensions */}
      <div className="space-y-4 mb-6">
        {dimensions.map((dim, i) => (
          <motion.div
            key={dim.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ color: dim.color }}>{dimIcons[dim.name]}</span>
                <span className="font-semibold text-star-50">{dim.name}</span>
                <span className="ml-auto text-gold-400 font-medium">{dim.score}/100</span>
              </div>
              <div className="h-2 rounded-full bg-mystic-900 overflow-hidden mb-3">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: dim.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${dim.score}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.2, ease: 'easeOut' }}
                />
              </div>
              <p className="text-silver-300 text-sm leading-relaxed">
                {dim.name === '健康' && '健康是人生的基础，保持良好的作息习惯将让你充满活力。'}
                {dim.name === '爱情' && '感情运势良好，与亲密人之间关系和谐，适合主动表达心意。'}
                {dim.name === '事业' && '事业上有新机遇，提升专业技能将为你带来突破。'}
                {dim.name === '财富' && '财运稳定上升，理性消费与适度储蓄并行效果更佳。'}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Fortune Quote */}
      <Card className="mb-6 border-l-4 border-l-gold-400">
        <p className="text-star-50 text-lg italic leading-relaxed text-center">
          "{fortuneQuote}"
        </p>
      </Card>

      {/* Lucky Elements */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: <Hash className="w-5 h-5 text-gold-400" />, label: '幸运数字', value: luckyNumber },
          { icon: <Palette className="w-5 h-5 text-gold-400" />, label: '幸运色', value: luckyColor },
          { icon: <Compass className="w-5 h-5 text-gold-400" />, label: '幸运方位', value: luckyDirection },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.15 }}
          >
            <Card className="flex flex-col items-center p-4">
              {item.icon}
              <span className="text-2xl font-display font-bold text-star-50 mt-2">{item.value}</span>
              <span className="text-xs text-dust-400 mt-1">{item.label}</span>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mb-8">
        <Button variant="secondary" fullWidth onClick={reset} icon={<RotateCcw className="w-4 h-4" />}>
          再看一次
        </Button>
        <Button variant="primary" fullWidth onClick={() => router.push('/share/')} icon={<Share2 className="w-4 h-4" />}>
          分享卡片
        </Button>
      </div>
    </div>
  );
}
