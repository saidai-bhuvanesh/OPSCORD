import React from 'react';

export default function PredictionCard({
  service,
  issue,
  timeWindow,
  confidence,
}: {
  service: string;
  issue: string;
  timeWindow: string;
  confidence: number;
}) {
  return (
    <div
      style={{
        background: 'rgba(124,58,237,0.1)',
        border: '1px solid rgba(124,58,237,0.3)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: 4,
          background: '#a78bfa',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div
            style={{
              fontSize: 11,
              color: '#c4b5fd',
              fontFamily: 'var(--font-space-mono)',
              marginBottom: 4,
            }}
          >
            PREDICTED ANOMALY
          </div>
          <div style={{ fontWeight: 700, fontSize: 16, color: '#f1f5f9' }}>{service}</div>
          <div style={{ fontSize: 13, color: '#e2e8f0', marginTop: 2 }}>{issue}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              background: 'rgba(167,139,250,0.2)',
              color: '#c4b5fd',
              padding: '4px 8px',
              borderRadius: 6,
              fontSize: 11,
              fontWeight: 700,
              fontFamily: 'var(--font-space-mono)',
            }}
          >
            {confidence}% CONFIDENCE
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>ETA: {timeWindow}</div>
        </div>
      </div>
    </div>
  );
}
