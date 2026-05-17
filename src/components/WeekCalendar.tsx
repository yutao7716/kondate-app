import React from 'react';
import { WeekPlan, Recipe } from '../types';
import { RefreshCw, Star } from 'lucide-react';

interface Props {
  plan: WeekPlan | undefined;
  onSuggest: () => void;
  onReplace: (date: string, category: 'main' | 'side' | 'soup') => void;
  onRate: (date: string, rating: number) => void;
  onGenerateShopping: () => void;
}

const DAY_LABELS = ['月', '火', '水', '木', '金', '土', '日'];

const RecipeChip: React.FC<{
  recipe?: Recipe;
  onReplace: () => void;
  color: string;
}> = ({ recipe, onReplace, color }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: color, borderRadius: 8, padding: '6px 10px', marginBottom: 4, minHeight: 36,
  }}>
    <span style={{ fontSize: 13, fontWeight: 600, color: '#1C2B3A', flex: 1 }}>
      {recipe ? `${recipe.emoji} ${recipe.name}` : '—'}
    </span>
    <button
      onClick={onReplace}
      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', color: '#6B7280', borderRadius: 4 }}
      title="差し替え"
    >
      <RefreshCw size={13} />
    </button>
  </div>
);

const WeekCalendar: React.FC<Props> = ({ plan, onSuggest, onReplace, onRate, onGenerateShopping }) => {
  return (
    <div>
      {/* Action bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <button
          onClick={onSuggest}
          style={{
            flex: 1, padding: '12px 20px', borderRadius: 12, border: 'none',
            background: '#E8622A', color: '#fff', fontWeight: 800, fontSize: 15, cursor: 'pointer',
            minWidth: 160,
          }}
        >
          ✨ 翌週の献立を提案
        </button>
        {plan && (
          <button
            onClick={onGenerateShopping}
            style={{
              flex: 1, padding: '12px 20px', borderRadius: 12, border: '2px solid #3D7A5C',
              background: '#fff', color: '#3D7A5C', fontWeight: 700, fontSize: 15, cursor: 'pointer',
              minWidth: 160,
            }}
          >
            🛒 買い物リスト作成
          </button>
        )}
      </div>

      {!plan ? (
        <div style={{
          textAlign: 'center', padding: '60px 20px',
          background: '#FFF9EC', borderRadius: 16, border: '2px dashed #E5E0D5',
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🍱</div>
          <p style={{ color: '#6B7280', fontSize: 15, margin: 0 }}>
            「翌週の献立を提案」ボタンで<br />AI献立プランを自動生成します
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {plan.days.map((day, idx) => {
            const date = new Date(day.date);
            const dayLabel = DAY_LABELS[idx];
            const isWeekend = idx >= 5;

            return (
              <div key={day.date} style={{
                background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #E5E0D5',
                overflow: 'hidden', boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
              }}>
                {/* Day header */}
                <div style={{
                  background: isWeekend ? '#FFF0E8' : '#F8F6F2',
                  padding: '10px 16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{
                      fontWeight: 800, fontSize: 18, color: isWeekend ? '#E8622A' : '#1C2B3A',
                    }}>
                      {dayLabel}
                    </span>
                    <span style={{ fontSize: 12, color: '#6B7280' }}>
                      {date.getMonth() + 1}/{date.getDate()}
                    </span>
                    {day.main && (
                      <span style={{ fontSize: 11, color: '#6B7280', background: '#E8F5EE', borderRadius: 99, padding: '2px 8px' }}>
                        約{(day.main.calories + (day.side?.calories || 0) + (day.soup?.calories || 0))}kcal
                      </span>
                    )}
                  </div>
                  {/* Star rating */}
                  <div style={{ display: 'flex', gap: 2 }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        onClick={() => onRate(day.date, star)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 1 }}
                      >
                        <Star
                          size={14}
                          fill={day.rating && day.rating >= star ? '#F5C842' : 'none'}
                          color={day.rating && day.rating >= star ? '#F5C842' : '#D1D5DB'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recipes */}
                <div style={{ padding: '12px 16px' }}>
                  <div style={{ marginBottom: 6 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#6B7280', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>主菜</div>
                    <RecipeChip recipe={day.main} color="#FFF0E8" onReplace={() => onReplace(day.date, 'main')} />
                  </div>
                  <div style={{ marginBottom: 6 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#6B7280', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>副菜</div>
                    <RecipeChip recipe={day.side} color="#E8F5EE" onReplace={() => onReplace(day.date, 'side')} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#6B7280', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>汁物</div>
                    <RecipeChip recipe={day.soup} color="#EEF2FF" onReplace={() => onReplace(day.date, 'soup')} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WeekCalendar;
