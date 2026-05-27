'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Sparkles, ChevronLeft } from 'lucide-react';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const showBack = pathname !== '/' && pathname !== '/index.html';

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-space-950/60 border-b border-nebula">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-gold-400" />
          <span className="font-display text-lg font-bold tracking-tight text-star-50">
            Mystic<span className="text-gold-400">Palm</span>
          </span>
        </Link>
        {showBack && (
          <button
            onClick={() => router.back()}
            className="text-silver-300 hover:text-star-50 text-sm flex items-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> 返回
          </button>
        )}
      </div>
    </header>
  );
}
