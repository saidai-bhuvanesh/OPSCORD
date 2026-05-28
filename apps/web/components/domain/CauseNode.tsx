import React from 'react';

export default function CauseNode({
  x,
  y,
  title,
  type,
}: {
  x: number;
  y: number;
  title: string;
  type: 'root' | 'contributing' | 'impact';
}) {
  const styles = {
    root: { bg: 'rgba(239,68,68,0.1)', border: '#ef4444', text: '#ef4444' },
    contributing: { bg: 'rgba(245,158,11,0.1)', border: '#f59e0b', text: '#fcd34d' },
    impact: { bg: 'rgba(124,58,237,0.1)', border: '#a78bfa', text: '#c4b5fd' },
  };

  const style = styles[type];

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        background: style.bg,
        border: `1px solid ${style.border}`,
        borderRadius: 8,
        padding: '8px 12px',
        textAlign: 'center',
        zIndex: 10,
        boxShadow: `0 0 12px ${style.bg}`,
      }}
    >
      <div
        style={{
          fontSize: 9,
          fontFamily: 'var(--font-space-mono)',
          color: style.text,
          marginBottom: 4,
          textTransform: 'uppercase',
        }}
      >
        {type}
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', color: '#f1f5f9' }}>
        {title}
      </div>
    </div>
  );
}
