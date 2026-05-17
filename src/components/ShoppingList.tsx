import React, { useState } from 'react';
import { ShoppingItem } from '../types';
import { CATEGORY_LABELS } from '../data/recipes';
import { Trash2, Share2 } from 'lucide-react';

interface Props {
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onClear: () => void;
}

const ShoppingList: React.FC<Props> = ({ items, onToggle, onClear }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(items.map(i => i.category)))];

  const filteredItems = activeCategory === 'all'
    ? items
    : items.filter(i => i.category === activeCategory);

  const checkedCount = items.filter(i => i.checked).length;

  const handleShare = () => {
    const text = items
      .filter(i => !i.checked)
      .map(i => `・${i.name} ${i.amount}${i.unit}`)
      .join('\n');
    if (navigator.share) {
      navigator.share({ title: '今週の買い物リスト', text });
    } else {
      navigator.clipboard.writeText(text).then(() => alert('クリップボードにコピーしました'));
    }
  };

  if (items.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '60px 20px',
        background: '#FFF9EC', borderRadius: 16, border: '2px dashed #E5E0D5',
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
        <p style={{ color: '#6B7280', fontSize: 15, margin: 0 }}>
          献立カレンダーで週の献立を設定してから<br />「買い物リスト作成」を押してください
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header stats */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: '#3D7A5C', borderRadius: 14, padding: '14px 18px', marginBottom: 16,
        color: '#fff',
      }}>
        <div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>購入済み / 合計</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{checkedCount} / {items.length} 品</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={handleShare}
            style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 10,
              padding: '8px 14px', color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 13,
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            <Share2 size={15} /> 共有
          </button>
          <button
            onClick={onClear}
            style={{
              background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 10,
              padding: '8px 12px', color: '#fff', cursor: 'pointer',
            }}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ background: '#E5E0D5', borderRadius: 99, height: 6, marginBottom: 16, overflow: 'hidden' }}>
        <div style={{
          background: '#3D7A5C', borderRadius: 99, height: '100%',
          width: `${items.length > 0 ? (checkedCount / items.length) * 100 : 0}%`,
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 16 }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              flexShrink: 0, padding: '8px 16px', borderRadius: 99, border: 'none', cursor: 'pointer',
              background: activeCategory === cat ? '#1C2B3A' : '#F3F4F6',
              color: activeCategory === cat ? '#fff' : '#6B7280',
              fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap',
            }}
          >
            {cat === 'all' ? '🗂️ すべて' : CATEGORY_LABELS[cat] || cat}
          </button>
        ))}
      </div>

      {/* Items - large touch targets */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filteredItems.map(item => (
          <button
            key={item.id}
            onClick={() => onToggle(item.id)}
            style={{
              width: '100%', textAlign: 'left', cursor: 'pointer',
              background: item.checked ? '#F0FDF4' : '#FFFFFF',
              border: `2px solid ${item.checked ? '#86EFAC' : '#E5E0D5'}`,
              borderRadius: 14, padding: '14px 18px',
              display: 'flex', alignItems: 'center', gap: 14,
              transition: 'all 0.2s ease',
              boxShadow: item.checked ? 'none' : '0 1px 6px rgba(0,0,0,0.05)',
            }}
          >
            {/* Checkbox circle */}
            <div style={{
              width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
              border: `2px solid ${item.checked ? '#3D7A5C' : '#D1D5DB'}`,
              background: item.checked ? '#3D7A5C' : '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, color: '#fff',
            }}>
              {item.checked ? '✓' : ''}
            </div>

            {/* Item info */}
            <div style={{ flex: 1 }}>
              <div style={{
                fontWeight: 700, fontSize: 16,
                color: item.checked ? '#9CA3AF' : '#1C2B3A',
                textDecoration: item.checked ? 'line-through' : 'none',
              }}>
                {item.name}
              </div>
              <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>
                {item.amount}{item.unit} · {item.recipeName}
              </div>
            </div>

            {/* Category badge */}
            <div style={{
              fontSize: 11, color: '#6B7280', background: '#F3F4F6',
              borderRadius: 6, padding: '3px 8px', flexShrink: 0,
            }}>
              {CATEGORY_LABELS[item.category]?.split(' ')[0]}
            </div>
          </button>
        ))}
      </div>

      {checkedCount === items.length && items.length > 0 && (
        <div style={{
          textAlign: 'center', marginTop: 24, padding: 20,
          background: '#E8F5EE', borderRadius: 14,
        }}>
          <div style={{ fontSize: 32 }}>🎉</div>
          <div style={{ fontWeight: 700, color: '#3D7A5C', marginTop: 8 }}>お買い物完了！</div>
        </div>
      )}
    </div>
  );
};

export default ShoppingList;
