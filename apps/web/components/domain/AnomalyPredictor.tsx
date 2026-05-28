import React from 'react';
import PredictionCard from './PredictionCard';
import ForecastTimeline from './ForecastTimeline';

export default function AnomalyPredictor() {
  return (
    <div className="card" style={{ borderRadius: 12, overflow: 'hidden' }}>
      <div
        style={{
          padding: '12px 18px',
          background: 'rgba(124,58,237,0.08)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#a78bfa',
            animation: 'pulseGlow 2s infinite',
            display: 'inline-block',
          }}
        />
        <span style={{ fontWeight: 700, fontSize: 14, color: '#c4b5fd' }}>
          AI Anomaly Predictor
        </span>
      </div>

      <div style={{ padding: 16 }}>
        <PredictionCard
          service="Payment Processing Pod (eu-west-1)"
          issue="Memory Leak trajectory indicates OOM"
          confidence={92}
          timeWindow="45 mins"
        />
        <ForecastTimeline />
      </div>
    </div>
  );
}
