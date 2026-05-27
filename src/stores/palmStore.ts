'use client';

import { create } from 'zustand';

export interface LineResult {
  id: string;
  name: string;
  score: number;
  color: string;
  brief: string;
  detail: string;
}

export interface Dimension {
  name: string;
  score: number;
  color: string;
}

export interface AnalysisResult {
  lines: LineResult[];
  dimensions: Dimension[];
  overallScore: number;
  overallFortune: string;
  luckyNumber: number;
  luckyColor: string;
  luckyDirection: string;
  fortuneQuote: string;
}

interface PalmState {
  imageFile: File | null;
  imageUrl: string | null;
  imageRotation: number;
  analysisResult: AnalysisResult | null;
  setImage: (file: File, url: string) => void;
  rotateImage: () => void;
  generateResult: () => void;
  reset: () => void;
}

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

const lineNames = [
  { id: 'life', name: '生命线', color: '#34D399' },
  { id: 'wisdom', name: '智慧线', color: '#60A5FA' },
  { id: 'love', name: '感情线', color: '#F472B6' },
  { id: 'career', name: '事业线', color: '#FBBF24' },
  { id: 'wealth', name: '财富线', color: '#A78BFA' },
];

const briefs: Record<string, string[]> = {
  life: ['生命力旺盛，精力充沛', '健康状况良好，注意作息', '体质偏弱，需加强锻炼', '生命力强劲，抗压能力强', '平衡稳定，注意保养'],
  wisdom: ['思维敏捷，学习能力强', '理性冷静，善于分析', '创意丰富，思维活跃', '逻辑缜密，判断准确', '智慧线与生命线分离，独立自主'],
  love: ['情感丰富，人缘极佳', '感情细腻，重视家庭', '桃花旺盛，异性缘好', '情感稳定，忠贞专一', '感情线较长，善于表达爱意'],
  career: ['事业心强，目标明确', '贵人运旺，步步高升', '适合创业，敢于冒险', '职场稳健，厚积薄发', '事业线清晰，前途光明'],
  wealth: ['财运亨通，理财有道', '正财稳定，偏财偶得', '财富积累较慢，需耐心', '善于投资，眼光独到', '财富线多分叉，财源广进'],
};

const details: Record<string, string[]> = {
  life: [
    '你的生命线条深长清晰，代表生命力旺盛，身体素质良好。日常生活中你精力充沛，能够应对各种挑战。建议保持规律作息，适量运动，这份旺盛的生命力将伴随你度过精彩人生。',
    '生命线弧度优美，显示你拥有较强的恢复能力和适应能力。即使遇到健康问题，也能较快康复。注意劳逸结合，避免过度消耗体力。',
  ],
  wisdom: [
    '智慧线平直有力，表明你思维清晰、逻辑性强。在学习和工作中，你善于理性分析问题，做出明智决策。这种思维方式将帮助你在专业领域取得成就。',
    '你的智慧线略有弧度，说明你在理性与感性之间保持着良好平衡。既有逻辑分析能力，又不乏创造力和直觉，是难得的全面型人才。',
  ],
  love: [
    '感情线绵长深刻，显示你重情重义，对待感情真诚而投入。你善于表达情感，与家人朋友关系融洽。在爱情中，你是值得信赖的伴侣。',
    '感情线末端分叉，暗示你拥有丰富的情感世界和良好的人际交往能力。你容易获得他人好感，桃花运不错，但需学会分辨真心与假意。',
  ],
  career: [
    '事业线笔直向上，预示你事业心强，有明确的人生目标。你在工作中踏实努力，容易获得上司赏识。未来三年是事业上升期，把握机会将大有可为。',
    '你的事业线从生命线延伸而出，表示家庭对你的事业有较大支持。适合在熟悉的领域深耕，循序渐进地积累经验和资源。',
  ],
  wealth: [
    '财富线清晰且有多条辅助线，预示财运不错。你具备良好的理财意识，懂得开源节流。建议多元化投资，但需控制风险，稳健增值。',
    '财富线与事业线交汇，说明你的财富主要来源于事业收入。专注于提升专业能力，收入自然会水涨船高。偏财运一般，不宜投机。',
  ],
};

const fortuneQuotes = [
  '星光不问赶路人，时光不负有心人。',
  '你的掌心藏着整个宇宙的秘密。',
  '命运给你一个低谷，是为了让你登上更高的山峰。',
  '每一次选择，都在书写未来的篇章。',
  '心中有光，脚下有路，未来可期。',
  '星辰大海，皆在掌中。',
  '低谷时积蓄力量，高峰时保持谦逊。',
  '你的潜力远超你的想象。',
  '顺其自然，是最好的安排。',
  '今天的努力，是明天的礼物。',
];

const luckyColors = ['琥珀金', '星空紫', '翡翠绿', '珊瑚粉', '月光银', '深海蓝', '晨曦橙', '薄荷青'];
const luckyDirections = ['东南', '正北', '西南', '正东', '西北', '正南', '东北', '正西'];

export const usePalmStore = create<PalmState>((set, get) => ({
  imageFile: null,
  imageUrl: null,
  imageRotation: 0,
  analysisResult: null,

  setImage: (file: File, url: string) => {
    set({ imageFile: file, imageUrl: url, analysisResult: null });
  },

  rotateImage: () => {
    set((state) => ({ imageRotation: (state.imageRotation + 90) % 360 }));
  },

  generateResult: () => {
    const file = get().imageFile;
    const seed = file ? simpleHash(file.name + file.size + file.lastModified) : Math.floor(Math.random() * 1000000);
    const rand = (mod: number) => (seed + mod) % mod;
    const randRange = (min: number, max: number, offset: number) => min + ((seed + offset) % (max - min + 1));

    const lines: LineResult[] = lineNames.map((ln, i) => ({
      id: ln.id,
      name: ln.name,
      score: randRange(3, 5, i * 100),
      color: ln.color,
      brief: briefs[ln.id][rand(briefs[ln.id].length)],
      detail: details[ln.id][rand(details[ln.id].length)],
    }));

    const dimensions: Dimension[] = [
      { name: '健康', score: randRange(70, 95, 10), color: '#34D399' },
      { name: '爱情', score: randRange(65, 95, 20), color: '#F472B6' },
      { name: '事业', score: randRange(68, 95, 30), color: '#FBBF24' },
      { name: '财富', score: randRange(60, 92, 40), color: '#A78BFA' },
    ];

    const overallScore = Math.round(dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length);

    const overallFortunes = [
      `综合分析，你的掌纹显示出一位${lines[0].score >= 4 ? '充满活力' : '内敛沉稳'}且${lines[1].score >= 4 ? '聪明睿智' : '踏实可靠'}的人。近期运势整体呈上升趋势，尤其在${dimensions.sort((a,b)=>b.score-a.score)[0].name}方面表现亮眼。保持积极心态，好运将持续降临。`,
      `你的掌纹图谱独特而深刻，暗示着你正处于人生的重要转折期。${dimensions[2].score >= 80 ? '事业上将迎来突破性进展，' : ''}${dimensions[1].score >= 80 ? '感情生活甜蜜美满，' : ''}整体而言，未来三个月是把握机遇的黄金时期。`,
    ];

    const result: AnalysisResult = {
      lines,
      dimensions,
      overallScore,
      overallFortune: overallFortunes[rand(overallFortunes.length)],
      luckyNumber: randRange(1, 99, 50),
      luckyColor: luckyColors[rand(luckyColors.length)],
      luckyDirection: luckyDirections[rand(luckyDirections.length)],
      fortuneQuote: fortuneQuotes[rand(fortuneQuotes.length)],
    };

    set({ analysisResult: result });
  },

  reset: () => {
    set({ imageFile: null, imageUrl: null, imageRotation: 0, analysisResult: null });
  },
}));
