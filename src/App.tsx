import React, { useState } from 'react';
import { CalendarDays, ShoppingCart, History, User } from 'lucide-react';
import WeekCalendar from './components/WeekCalendar';
import ShoppingList from './components/ShoppingList';
import HistoryPage from './components/HistoryPage';
import ProfilePage from './components/ProfilePage';
import { useMealPlanner } from './hooks/useMealPlanner';
import { getSeason } from './data/recipes';
import './App.css';

type Tab = 'calendar' | 'shopping' | 'history' | 'profile';

const SEASON_BG: Record<string, string> = {
  spring: 'linear-gradient(135deg, #FFB7C5 0%, #FFF0E8 100%)',
  summer: 'linear-gradient(135deg, #7EC8E3 0%, #E8F5EE 100%)',
  autumn: 'linear-gradient(135deg, #E8622A 0%, #F5C842 100%)',
  winter: 'linear-gradient(135deg, #B8D4E8 0%, #EEF2FF 100%)',
};

const SEASON_EMOJI: Record<string, string> = {
  spring: '🌸', summer: '🌻', autumn: '🍁', winter: '❄️',
};

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('calendar');
  const planner = useMealPlanner();
  const season = getSeason();

  const handleGenerateShopping = () => {
    planner.generateShoppingList();
    setActiveTab('shopping');
  };

  const tabs: { id: Tab; label: string; Icon: React.ElementType }[] = [
    { id: 'calendar', label: '献立', Icon: CalendarDays },
    { id: 'shopping', label: '買い物', Icon: ShoppingCart },
    { id: 'history', label: '履歴', Icon: History },
    { id: 'profile', label: '設定', Icon: User },
  ];

  const shoppingBadge = planner.shoppingList.filter(i => !i.checked).length;

  return (
    <div style={{ minHeight: '100vh', background: '#FFFDF7', display: 'flex', flexDirection: 'column', maxWidth: 480, margin: '0 auto', position: 'relative' }}>
      {/* Header */}
      <div style={{ background: SEASON_BG[season], padding: '20px 20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(28,43,58,0.6)', letterSpacing: 1, textTransform: 'uppercase' }}>
              {SEASON_EMOJI[season]} AI献立サポート
            </div>
            <h1 style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 900, color: '#1C2B3A' }}>
              {activeTab === 'calendar' && '今週の献立'}
              {activeTab === 'shopping' && '買い物リスト'}
              {activeTab === 'history' && '献立履歴'}
              {activeTab === 'profile' && 'プロフィール設定'}
            </h1>
          </div>
          <div style={{ fontSize: 40 }}>
            {activeTab === 'calendar' ? '🍱' : activeTab === 'shopping' ? '🛒' : activeTab === 'history' ? '📊' : '⚙️'}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '20px 16px', overflowY: 'auto', paddingBottom: 90 }}>
        {activeTab === 'calendar' && (
          <WeekCalendar
            plan={planner.getCurrentWeekPlan()}
            onSuggest={planner.suggestWeekMenu}
            onReplace={planner.replaceRecipe}
            onRate={planner.rateDay}
            onGenerateShopping={handleGenerateShopping}
          />
        )}
        {activeTab === 'shopping' && (
          <ShoppingList
            items={planner.shoppingList}
            onToggle={planner.toggleShoppingItem}
            onClear={planner.clearShoppingList}
          />
        )}
        {activeTab === 'history' && (
          <HistoryPage weekPlans={planner.weekPlans} />
        )}
        {activeTab === 'profile' && (
          <ProfilePage profile={planner.profile} onSave={planner.setProfile} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 480,
        background: '#fff', borderTop: '1.5px solid #E5E0D5',
        display: 'flex', padding: '8px 0 12px',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
      }}>
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          const badge = id === 'shopping' && shoppingBadge > 0 ? shoppingBadge : 0;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 4, background: 'none', border: 'none', cursor: 'pointer', position: 'relative',
              }}
            >
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: active ? '#1C2B3A' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}>
                  <Icon size={22} color={active ? '#fff' : '#9CA3AF'} strokeWidth={active ? 2.5 : 1.8} />
                </div>
                {badge > 0 && (
                  <div style={{
                    position: 'absolute', top: -4, right: -4,
                    width: 18, height: 18, borderRadius: '50%',
                    background: '#E8622A', color: '#fff',
                    fontSize: 11, fontWeight: 800,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {badge > 9 ? '9+' : badge}
                  </div>
                )}
              </div>
              <span style={{ fontSize: 11, fontWeight: active ? 700 : 500, color: active ? '#1C2B3A' : '#9CA3AF' }}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App;
