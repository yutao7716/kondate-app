import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Save } from 'lucide-react';

interface Props {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

const ProfilePage: React.FC<Props> = ({ profile, onSave }) => {
  const [draft, setDraft] = useState<UserProfile>({ ...profile });
  const [saved, setSaved] = useState(false);

  const update = (key: keyof UserProfile, value: any) => {
    setDraft(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    onSave(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const allergyOptions = ['えび', 'かに', '小麦', 'そば', '卵', '乳', '落花生'];
  const cuisineOptions = ['和食', '洋食', '中華', 'イタリアン', 'エスニック'];

  const sectionStyle: React.CSSProperties = {
    background: '#fff', borderRadius: 16, border: '1.5px solid #E5E0D5',
    padding: '20px', marginBottom: 16,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase',
    letterSpacing: 0.5, marginBottom: 10, display: 'block',
  };

  return (
    <div>
      {/* Family */}
      <div style={sectionStyle}>
        <span style={labelStyle}>👨‍👩‍👧 家族構成</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 14, color: '#1C2B3A', fontWeight: 600 }}>人数:</span>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <button key={n} onClick={() => update('familySize', n)} style={{
              width: 40, height: 40, borderRadius: 10, border: 'none', cursor: 'pointer',
              background: draft.familySize === n ? '#E8622A' : '#F3F4F6',
              color: draft.familySize === n ? '#fff' : '#6B7280',
              fontWeight: 800, fontSize: 16,
            }}>{n}</button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => update('hasChildren', !draft.hasChildren)}
            style={{
              padding: '8px 18px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: draft.hasChildren ? '#3D7A5C' : '#F3F4F6',
              color: draft.hasChildren ? '#fff' : '#6B7280',
              fontWeight: 700, fontSize: 14,
            }}
          >
            {draft.hasChildren ? '✓ ' : ''}子どもあり
          </button>
        </div>
      </div>

      {/* Cooking time */}
      <div style={sectionStyle}>
        <span style={labelStyle}>⏱️ 平日の調理時間の目安</span>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[15, 20, 30, 45, 60].map(t => (
            <button key={t} onClick={() => update('cookingTimeLimit', t)} style={{
              padding: '10px 18px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: draft.cookingTimeLimit === t ? '#E8622A' : '#F3F4F6',
              color: draft.cookingTimeLimit === t ? '#fff' : '#6B7280',
              fontWeight: 700, fontSize: 14,
            }}>
              {t}分以内
            </button>
          ))}
        </div>
      </div>

      {/* Allergies */}
      <div style={sectionStyle}>
        <span style={labelStyle}>⚠️ アレルギー・除外食材</span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {allergyOptions.map(a => {
            const active = draft.allergies.includes(a);
            return (
              <button key={a} onClick={() => {
                update('allergies', active ? draft.allergies.filter(x => x !== a) : [...draft.allergies, a]);
              }} style={{
                padding: '8px 16px', borderRadius: 99, border: `2px solid ${active ? '#E8622A' : '#E5E0D5'}`,
                cursor: 'pointer', fontWeight: 700, fontSize: 13,
                background: active ? '#FFF0E8' : '#fff',
                color: active ? '#E8622A' : '#6B7280',
              }}>
                {active ? '✓ ' : ''}{a}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuisine preferences */}
      <div style={sectionStyle}>
        <span style={labelStyle}>🍽️ 好みの料理ジャンル</span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {cuisineOptions.map(c => {
            const active = draft.preferredCuisines.includes(c);
            return (
              <button key={c} onClick={() => {
                update('preferredCuisines', active ? draft.preferredCuisines.filter(x => x !== c) : [...draft.preferredCuisines, c]);
              }} style={{
                padding: '8px 16px', borderRadius: 99, border: `2px solid ${active ? '#3D7A5C' : '#E5E0D5'}`,
                cursor: 'pointer', fontWeight: 700, fontSize: 13,
                background: active ? '#E8F5EE' : '#fff',
                color: active ? '#3D7A5C' : '#6B7280',
              }}>
                {active ? '✓ ' : ''}{c}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleSave}
        style={{
          width: '100%', padding: '14px', borderRadius: 14, border: 'none',
          background: saved ? '#3D7A5C' : '#1C2B3A', color: '#fff',
          fontWeight: 800, fontSize: 16, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'background 0.3s',
        }}
      >
        <Save size={18} />
        {saved ? '✓ 保存しました！' : 'プロフィールを保存'}
      </button>
    </div>
  );
};

export default ProfilePage;
