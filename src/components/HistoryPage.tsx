import React from 'react';
import { WeekPlan } from '../types';
import { SEASON_LABELS, getSeason } from '../data/recipes';

interface Props {
  weekPlans: WeekPlan[];
}

const HistoryPage: React.FC<Props> = ({ weekPlans }) => {
  const currentSeason = getSeason();

  // Collect all rated days
  const ratedDays = weekPlans.flatMap(wp =>
    wp.days.filter(d => d.rating && d.main)
  ).sort((a, b) => (b.rating || 0) - (a.rating || 0));

  // Count recipe frequency
  const recipeCount = new Map<string, { name: string; emoji: string; count: number }>();
  weekPlans.forEach(wp => {
    wp.days.forEach(d => {
      [d.main, d.side, d.soup].forEach(r => {
        if (!r) return;
        const cur = recipeCount.get(r.id);
        if (cur) cur.count++;
        else recipeCount.set(r.id, { name: r.name, emoji: r.emoji, count: 1 });
      });
    });
  });
  const topRecipes = Array.from(recipeCount.values()).sort((a, b) => b.count - a.count).slice(0, 5);

  if (weekPlans.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '60px 20px',
        background: '#FFF9EC', borderRadius: 16, border: '2px dashed #E5E0D5',
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
        <p style={{ color: '#6B7280', fontSize: 15, margin: 0 }}>
          献立を作成すると<br />ここに履歴と分析が表示されます
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Season info */}
      <div style={{
        background: 'linear-gradient(135deg, #E8622A, #F5A262)',
        borderRadius: 16, padding: '20px 24px', color: '#fff',
      }}>
        <div style={{ fontSize: 13, opacity: 0.85 }}>現在の季節</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>
          {SEASON_LABELS[currentSeason]} の献立
        </div>
        <div style={{ fontSize: 13, opacity: 0.8, marginTop: 6 }}>
          旬の食材を優先した献立を自動提案しています
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[
          { label: '記録週数', value: weekPlans.length, unit: '週', color: '#E8622A', bg: '#FFF0E8' },
          { label: '記録献立数', value: weekPlans.reduce((s, wp) => s + wp.days.filter(d => d.main).length, 0), unit: '日分', color: '#3D7A5C', bg: '#E8F5EE' },
          { label: 'お気に入り', value: ratedDays.filter(d => (d.rating || 0) >= 4).length, unit: '品', color: '#7C5CDB', bg: '#F0ECFF' },
          { label: 'レシピ種類', value: recipeCount.size, unit: '種', color: '#1C7AB5', bg: '#E8F4FF' },
        ].map((stat, i) => (
          <div key={i} style={{
            background: stat.bg, borderRadius: 14, padding: '16px',
            border: `1.5px solid ${stat.color}22`,
          }}>
            <div style={{ fontSize: 12, color: '#6B7280', fontWeight: 600 }}>{stat.label}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: stat.color, lineHeight: 1.2, marginTop: 4 }}>
              {stat.value}<span style={{ fontSize: 14 }}>{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Top recipes */}
      {topRecipes.length > 0 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1.5px solid #E5E0D5', padding: '20px' }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 15, fontWeight: 800 }}>🏆 よく登場するレシピ</h3>
          {topRecipes.map((r, i) => (
            <div key={r.name} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 0', borderBottom: i < topRecipes.length - 1 ? '1px solid #F3F4F6' : 'none',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: i === 0 ? '#F5C842' : i === 1 ? '#D1D5DB' : '#CD853F',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <span style={{ fontSize: 18 }}>{r.emoji}</span>
              <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{r.name}</span>
              <span style={{
                fontSize: 12, color: '#6B7280', background: '#F3F4F6',
                borderRadius: 99, padding: '3px 10px', fontWeight: 600,
              }}>
                {r.count}回
              </span>
            </div>
          ))}
        </div>
      )}

      {/* High-rated meals */}
      {ratedDays.length > 0 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1.5px solid #E5E0D5', padding: '20px' }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 15, fontWeight: 800 }}>⭐ 高評価の献立</h3>
          {ratedDays.slice(0, 5).map((day, i) => (
            <div key={`${day.date}-${i}`} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 0', borderBottom: i < Math.min(ratedDays.length, 5) - 1 ? '1px solid #F3F4F6' : 'none',
            }}>
              <div style={{ fontSize: 22 }}>{day.main?.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{day.main?.name}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{day.date}</div>
              </div>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1, 2, 3, 4, 5].map(s => (
                  <span key={s} style={{ fontSize: 13, color: (day.rating || 0) >= s ? '#F5C842' : '#E5E0D5' }}>★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Week history */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1.5px solid #E5E0D5', padding: '20px' }}>
        <h3 style={{ margin: '0 0 14px', fontSize: 15, fontWeight: 800 }}>📅 週別履歴</h3>
        {weekPlans.slice().reverse().map((wp, i) => {
          const date = new Date(wp.weekStart);
          return (
            <div key={wp.weekStart} style={{
              padding: '12px 0',
              borderBottom: i < weekPlans.length - 1 ? '1px solid #F3F4F6' : 'none',
            }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: '#1C2B3A', marginBottom: 6 }}>
                {date.getMonth() + 1}月{date.getDate()}日の週
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {wp.days.filter(d => d.main).map(d => (
                  <span key={d.date} style={{
                    fontSize: 12, background: '#F8F6F2', borderRadius: 6, padding: '3px 8px',
                  }}>
                    {d.main?.emoji} {d.main?.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HistoryPage;
