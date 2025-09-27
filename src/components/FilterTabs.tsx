import React from 'react';

type FilterKey = 'all'|'completed'|'pending';

type Props = {
  filter: FilterKey;
  setFilter: (f: FilterKey) => void;
}

export default function FilterTabs({ filter, setFilter }: Props){
  const tabs = [
    { key: 'all' as const, label: 'All' },
    { key: 'completed' as const, label: 'Completed' },
    { key: 'pending' as const, label: 'Pending' },
  ];

  const inactiveStyle: React.CSSProperties = {
    padding: '6px 10px',
    borderRadius: 10,
    background: '#f3f4f6',
    color: '#111827',
    border: 'none',
    cursor: 'pointer'
  };

  const activeStyle: React.CSSProperties = {
    padding: '6px 10px',
    borderRadius: 10,
    background: '#0ea5e9',
    color: 'white',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer'
  };

  return (
    <div className="flex gap-2" role="tablist" aria-label="Filter tasks">
      {tabs.map(t => {
        const isActive = filter === t.key;
        return (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            role="tab"
            aria-pressed={isActive}
            style={isActive ? activeStyle : inactiveStyle}
            className="min-w-[72px] flex items-center justify-center"
          >
            {t.label}
          </button>
        );
      })}
    </div>
  )
}
