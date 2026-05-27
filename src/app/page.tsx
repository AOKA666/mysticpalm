'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ScanLine, ScrollText, Share2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function HomePage() {
  const features = [
    {
      icon: <ScanLine className="w-8 h-8 text-gold-400" />,
      title: '智能扫描',
      desc: '沉浸式 AI 扫描动画，让你感受真实的分析体验',
    },
    {
      icon: <ScrollText className="w-8 h-8 text-gold-400" />,
      title: '运势解读',
      desc: '五大手线综合分析，生成专属于你的运势报告',
    },
    {
      icon: <Share2 className="w-8 h-8 text-gold-400" />,
      title: '精美分享',
      desc: '一键生成分享卡片，让好运传播到朋友圈',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col items-center justify-center text-center pt-8 pb-12">
        <motion.div
          className="mb-6"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles className="w-16 h-16 text-gold-400" />
        </motion.div>

        <motion.h1
          className="font-display text-4xl sm:text-5xl lg:text-6xl text-star-50 mb-4"
          style={{ textShadow: '0 0 20px rgba(245, 158, 11, 0.5)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          探索你的掌心密码
        </motion.h1>

        <motion.p
          className="text-lg text-silver-300 mb-10 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          AI 手相分析 · 发现未知的自己
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link href="/upload/">
            <Button variant="primary" size="lg" icon={<Sparkles className="w-5 h-5" />} fullWidth className="sm:w-auto sm:px-12">
              开始看手相
            </Button>
          </Link>
        </motion.div>

        <motion.p
          className="mt-4 text-xs text-dust-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          无需注册 · 仅前端处理 · 保护隐私
        </motion.p>
      </section>

      {/* Features */}
      <section className="pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <Card className="h-full flex flex-col items-center text-center">
                <div className="mb-3">{f.icon}</div>
                <h3 className="text-star-50 font-semibold text-lg mb-1">{f.title}</h3>
                <p className="text-silver-300 text-sm">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
