import React, { useMemo, useState } from 'react';
import { Trophy, Sparkles, MessageCircleHeart, Crown, Star } from 'lucide-react';

function RankBadge({ index }) {
  if (index === 0) {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-white shadow-sm text-sm font-bold">
        <Crown className="h-4 w-4" />
      </span>
    );
  }
  if (index === 1) {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-sky-500 text-white shadow-xs text-xs font-bold">
        2
      </span>
    );
  }
  if (index === 2) {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-500 text-white shadow-xs text-xs font-bold">
        3
      </span>
    );
  }
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-500 shadow-2xs">
      <Star className="h-3.5 w-3.5 fill-emerald-400" />
    </span>
  );
}

const CARD_TINTS = {
  moon: 'bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/50 border-emerald-100',
  forest: 'bg-gradient-to-br from-sky-50/90 via-white to-emerald-50/45 border-sky-100',
  holo: 'bg-gradient-to-br from-rose-50/75 via-white to-amber-50/55 border-rose-100',
};

export default function CommunityWall({ leaderboard, wishes, onToggleLike }) {
  const [filter, setFilter] = useState('recent');
  const [poppingId, setPoppingId] = useState(null);

  const sortedWishes = useMemo(() => {
    const copy = [...wishes];
    if (filter === 'top') {
      return copy.sort((a, b) => {
        const amtA = a.hideAmount ? 0 : a.amount;
        const amtB = b.hideAmount ? 0 : b.amount;
        if (amtB !== amtA) return amtB - amtA;
        return b.likes - a.likes;
      });
    }
    return copy.sort((a, b) => b.createdAt - a.createdAt);
  }, [wishes, filter]);

  const handleHeartClick = (id) => {
    setPoppingId(id);
    onToggleLike(id);
    setTimeout(() => {
      setPoppingId((prev) => (prev === id ? null : prev));
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* 1. Top S2U Supporters Leaderboard Card */}
      <div className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-emerald-100 text-amber-600">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F2922] leading-tight">
                Top S2U Supporters
              </h3>
              <p className="text-[11px] text-[#5A726A]">
                อันดับผู้สนับสนุนสูงสุด 5 อันดับแรก 🌿
              </p>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            Top 5 ✦
          </span>
        </div>

        <div className="space-y-2.5">
          {leaderboard.slice(0, 5).map((supporter, idx) => (
            <div
              key={supporter.id}
              className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 border transition-all duration-300 hover:-translate-y-0.5 ${
                idx === 0
                  ? 'bg-gradient-to-r from-amber-50/90 via-white to-emerald-50/75 border-amber-200/90'
                  : 'bg-white/90 border-emerald-100/80 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <RankBadge index={idx} />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2922] truncate">
                    {supporter.name}
                  </p>
                  {supporter.note && (
                    <p className="text-[11px] text-[#5A726A] truncate">
                      {supporter.note}
                    </p>
                  )}
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 text-xs sm:text-sm font-bold tabular-nums text-emerald-700">
                {supporter.amount.toLocaleString('th-TH')} ฿
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Bright Spring Wish Wall */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-sky-100 text-sky-600">
              <MessageCircleHeart className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F2922] leading-tight">
                กำแพงคำอวยพรถึงจีอู 🌿
              </h3>
              <p className="text-[11px] text-[#5A726A]">
                Spring Wish Wall ({wishes.length} ข้อความ)
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-full bg-emerald-50/90 p-1 border border-emerald-200/70">
            <button
              type="button"
              onClick={() => setFilter('recent')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                filter === 'recent'
                  ? 'bg-white text-emerald-700 shadow-2xs'
                  : 'text-[#475E57] hover:text-[#0F2922]'
              }`}
            >
              ล่าสุด
            </button>
            <button
              type="button"
              onClick={() => setFilter('top')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                filter === 'top'
                  ? 'bg-white text-sky-600 shadow-2xs'
                  : 'text-[#475E57] hover:text-[#0F2922]'
              }`}
            >
              ยอดสูงสุด
            </button>
          </div>
        </div>

        <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1 custom-scrollbar">
          {sortedWishes.map((wish, idx) => {
            const tintClass =
              CARD_TINTS[wish.tint] ||
              CARD_TINTS[['moon', 'forest', 'holo'][idx % 3]];
            const isPopping = poppingId === wish.id;

            return (
              <article
                key={wish.id}
                className={`relative rounded-2xl p-4 border transition-all duration-300 hover:shadow-sm ${tintClass} ${
                  wish.isNew ? 'animate-wish-in ring-2 ring-emerald-300' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-bold text-[#0F2922] truncate">
                        {wish.name}
                      </span>
                      {wish.isNew && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-2 py-0.5 text-[10px] font-bold text-white">
                          <Sparkles className="h-2.5 w-2.5" /> ใหม่
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#5A726A] mt-0.5">
                      {wish.timestamp}
                    </p>
                  </div>

                  {wish.hideAmount ? (
                    <span className="shrink-0 rounded-full bg-white border border-sky-200 px-2.5 py-1 text-[11px] font-semibold text-sky-600">
                      ผู้สนับสนุน 🩵
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-white border border-emerald-200 px-2.5 py-1 text-xs font-bold tabular-nums text-emerald-700">
                      {wish.amount.toLocaleString('th-TH')} ฿
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-xs sm:text-[13.5px] text-[#28423A] leading-relaxed whitespace-pre-line">
                  {wish.message}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] tracking-wider text-emerald-600/45 select-none">
                    ୨୧ JIWOO DAY 09.07 🌿
                  </span>
                  <button
                    type="button"
                    onClick={() => handleHeartClick(wish.id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-all duration-300 active:scale-90 cursor-pointer ${
                      wish.liked
                        ? 'bg-sky-100 border-sky-300 text-sky-700 shadow-2xs'
                        : 'bg-white border-emerald-200/80 text-[#475E57] hover:border-sky-300 hover:text-sky-600'
                    }`}
                  >
                    <span className={`inline-block ${isPopping ? 'animate-heart-pop' : ''}`}>
                      🩵
                    </span>
                    <span className="tabular-nums">{wish.likes}</span>
                    {isPopping && (
                      <span className="pointer-events-none absolute -top-3 right-1 text-[10px] text-amber-400 animate-ping">
                        ✦
                      </span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
