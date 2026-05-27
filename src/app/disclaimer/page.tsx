'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Home } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="py-8 max-w-prose mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-star-50 mb-6">免责声明</h1>

        <div className="space-y-4 text-silver-300 leading-relaxed">
          <p>
            <span className="text-star-50 font-medium">仅供娱乐</span>
            ：本网站（MysticPalm）提供的手相分析内容仅供娱乐和个人兴趣参考，
            <span className="text-star-50 font-medium">不构成任何医学、心理学、命理预测或其他专业建议</span>。
          </p>

          <p>
            <span className="text-star-50 font-medium">结果性质</span>
            ：所有分析结果均为前端模拟生成，基于预设模板和随机组合产生，
            <span className="text-star-50 font-medium">不代表真实情况或未来发展</span>。
            同一张照片的结果保持一致，仅为增加体验的一致性，并非真实分析。
          </p>

          <p>
            <span className="text-star-50 font-medium">隐私保护</span>
            ：我们
            <span className="text-star-50 font-medium">不上传、不存储用户上传的手掌照片</span>。
            所有图片处理均在用户浏览器本地完成，刷新页面后图片将丢失。
          </p>

          <p>
            <span className="text-star-50 font-medium">使用建议</span>
            ：请勿基于本网站的分析结果做出重大人生决策，也请勿将其作为医疗诊断或心理咨询的替代。
            如有健康或心理问题，请及时寻求专业人士帮助。
          </p>

          <p className="text-dust-400 text-sm">
            © 2026 MysticPalm. 保留所有权利。
          </p>
        </div>

        <div className="mt-8">
          <Link href="/">
            <Button variant="secondary" fullWidth icon={<Home className="w-4 h-4" />}>
              返回首页
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
