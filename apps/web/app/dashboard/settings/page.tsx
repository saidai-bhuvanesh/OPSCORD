'use client';

import React from 'react';

export default function SettingsPage() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', paddingBottom: 40 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px 0' }}>⚙️ System Settings</h1>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Configure observability preferences, API keys, and notification rules.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Section 1 */}
        <section
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 24,
          }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px 0', color: 'var(--text)' }}>
            Appearance
          </h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 16,
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>Theme Mode</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                Select your preferred command center aesthetic.
              </div>
            </div>
            <select
              style={{
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                padding: '8px 12px',
                borderRadius: 6,
                fontSize: 14,
                outline: 'none',
              }}
            >
              <option>Dark Mode</option>
              <option>Pitch Black (OLED)</option>
              <option>Light Mode (Beta)</option>
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>Animations</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                Enable smooth framer-motion transitions.
              </div>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24 }}>
              <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
              <span
                style={{
                  position: 'absolute',
                  cursor: 'pointer',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'var(--blue)',
                  borderRadius: 24,
                  transition: '0.4s',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    content: '""',
                    height: 18,
                    width: 18,
                    left: 22,
                    bottom: 3,
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    transition: '0.4s',
                  }}
                />
              </span>
            </label>
          </div>
        </section>

        {/* Section 2 */}
        <section
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 24,
          }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px 0', color: 'var(--text)' }}>
            API Integrations
          </h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 16,
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>
                Ingestion Key
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                Secret key for sending telemetry to OPSCORD.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="password"
                value="opscord_live_8f92j3..."
                readOnly
                style={{
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  padding: '8px 12px',
                  borderRadius: 6,
                  fontSize: 14,
                  outline: 'none',
                  width: 200,
                }}
              />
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
                Copy
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>
                Slack Webhook
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                Send critical alerts to a Slack channel.
              </div>
            </div>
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
              Connect Slack
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
