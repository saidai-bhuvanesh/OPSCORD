'use client';

import React from 'react';
import EventFeed from '../../../components/EventFeed';

export default function EventStreamPage() {
  return (
    <div
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div
        style={{
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}
      >
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px 0' }}>⚡ Event Stream</h1>
          <p style={{ color: 'var(--muted)', margin: 0 }}>
            Realtime chronological firehose of all infrastructure and application events.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            style={{
              background: 'var(--blue)',
              color: 'white',
              border: 'none',
              borderRadius: 6,
              padding: '8px 16px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Pause Stream
          </button>
          <button
            style={{
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '8px 16px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Export Logs
          </button>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 24,
          overflowY: 'auto',
        }}
      >
        {/* We use the pre-built EventFeed component here */}
        <EventFeed />
      </div>
    </div>
  );
}
