import React, { useMemo, useState } from 'react';
import { Trophy, Sparkles, MessageCircleHeart, Crown, Star } from 'lucide-react';

function RankBadge({ index }) {
  if (index === 0) {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 via-yellow-200 to-amber-400 text-slate-950 shadow-[0_0_16px_rgba(253,230,138,0.65)] text-sm font-bold">
        <Crown className="h-4 w-4" />
      </span>
    );
  }
  if (index === 1) {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-sky-200 text-slate-950 shadow-[0_0_12px_rgba(167,243,208,0.45)] text-xs font-bold">
        2
      </span>
    );
  }
  if (index === 2) {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-200 to-sky-300 text-slate-950 shadow-[0_0_12px_rgba(216,180,254,0.4)] text-xs font-bold">
        3
      </span>
    );
  }
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-300/12 border border-emerald-200/30 text-emerald-200 shadow-2xs">
      <Star className="h-3.5 w-3.5 fill-emerald-200/70" />
    </span>
  );
}

const CARD_TINTS = {
  moon: 'bg-gradient-to-br from-emerald-300/10 via-[#07201C]/65 to-[#041714]/65 border-emerald-200/22',
  forest: 'bg-gradient-to-br from-sky-300/10 via-[#07201C]/65 to-[#041714]/65 border-sky-200/22',
  holo: 'bg-gradient-to-br from-purple-300/10 via-[#07201C]/65 to-emerald-300/8 border-purple-200/22',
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
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-200/20 via-sky-200/20 to-amber-100/20 border border-emerald-200/30 text-amber-100">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-50 leading-tight">
                Top S2U Supporters
              </h3>
              <p className="text-[11px] text-slate-400">
                อันดับผู้สนับสนุนสูงสุด 5 อันดับแรก ✦
              </p>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-300/12 border border-emerald-200/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
            Top 5 ✦
          </span>
        </div>

        <div className="space-y-2.5">
          {leaderboard.slice(0, 5).map((supporter, idx) => (
            <div
              key={supporter.id}
              className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 border transition-all duration-300 hover:-translate-y-0.5 ${
                idx === 0
                  ? 'bg-gradient-to-r from-amber-200/14 via-[#07201C]/70 to-emerald-300/12 border-amber-100/35 shadow-[0_0_20px_-8px_rgba(253,230,138,0.35)]'
                  : 'bg-[#041714]/50 border-emerald-200/15 hover:border-emerald-200/35'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <RankBadge index={idx} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-50 truncate">
                    {supporter.name}
                  </p>
                  {supporter.note && (
                    <p className="text-[11px] text-slate-400 truncate">
                      {supporter.note}
                    </p>
                  )}
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-300/12 border border-emerald-200/25 px-3 py-1 text-xs sm:text-sm font-bold tabular-nums text-emerald-200">
                {supporter.amount.toLocaleString('th-TH')} ฿
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Starlit Forest Wish Wall */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-300/15 border border-emerald-200/30 text-emerald-200">
              <MessageCircleHeart className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-50 leading-tight">
                กำแพงคำอวยพรถึงจีอู ✦🌿
              </h3>
              <p className="text-[11px] text-slate-400">
                Starlit Wish Wall ({wishes.length} ข้อความ)
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-full bg-[#041714]/70 p-1 border border-emerald-200/20">
            <button
              type="button"
              onClick={() => setFilter('recent')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                filter === 'recent'
                  ? 'bg-emerald-200/20 text-emerald-100 ring-1 ring-emerald-200/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ล่าสุด
            </button>
            <button
              type="button"
              onClick={() => setFilter('top')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                filter === 'top'
                  ? 'bg-sky-200/20 text-sky-100 ring-1 ring-sky-200/40'
                  : 'text-slate-400 hover:text-slate-200'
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
                className={`relative rounded-2xl p-4 border transition-all duration-300 hover:border-emerald-200/40 ${tintClass} ${
                  wish.isNew
                    ? 'animate-wish-in ring-2 ring-emerald-200/60 shadow-[0_0_24px_-6px_rgba(110,231,183,0.45)]'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-bold text-slate-50 truncate">
                        {wish.name}
                      </span>
                      {wish.isNew && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-emerald-200 to-sky-200 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                          <Sparkles className="h-2.5 w-2.5" /> ใหม่
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {wish.timestamp}
                    </p>
                  </div>

                  {wish.hideAmount ? (
                    <span className="shrink-0 rounded-full bg-sky-300/12 border border-sky-200/30 px-2.5 py-1 text-[11px] font-semibold text-sky-200">
                      ผู้สนับสนุน 🩵
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-gradient-to-r from-emerald-200/15 via-sky-200/15 to-amber-100/15 border border-emerald-200/30 px-2.5 py-1 text-xs font-bold tabular-nums text-emerald-100">
                      {wish.amount.toLocaleString('th-TH')} ฿
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-xs sm:text-[13.5px] text-slate-200 leading-relaxed whitespace-pre-line">
                  {wish.message}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] tracking-wider text-emerald-200/45 select-none">
                    🌿 ⋆｡°✩ ୨୧ JIWOO DAY 09.07
                  </span>
                  <button
                    type="button"
                    onClick={() => handleHeartClick(wish.id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-all duration-300 active:scale-90 cursor-pointer ${
                      wish.liked
                        ? 'bg-sky-300/20 border-sky-200/55 text-sky-100 shadow-[0_0_14px_-3px_rgba(147,197,253,0.6)]'
                        : 'bg-[#041714]/60 border-emerald-200/20 text-slate-300 hover:border-sky-200/45 hover:text-sky-100'
                    }`}
                  >
                    <span className={`inline-block ${isPopping ? 'animate-heart-pop' : ''}`}>
                      🩵
                    </span>
                    <span className="tabular-nums">{wish.likes}</span>
                    {isPopping && (
                      <span className="pointer-events-none absolute -top-3 right-1 text-[10px] text-emerald-200 animate-ping">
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
