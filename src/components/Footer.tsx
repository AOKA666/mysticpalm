import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full py-6 border-t border-nebula mt-auto">
      <div className="max-w-2xl mx-auto px-4 flex flex-col items-center gap-3">
        <p className="text-dust-400 text-xs text-center">
          本网站仅供娱乐，分析结果不构成任何专业建议。
        </p>
        <div className="flex items-center gap-4 text-xs text-dust-500">
          <Link href="/disclaimer/" className="hover:text-silver-300 transition-colors">
            免责声明
          </Link>
          <span>·</span>
          <span>© 2026 MysticPalm</span>
        </div>
      </div>
    </footer>
  );
}
