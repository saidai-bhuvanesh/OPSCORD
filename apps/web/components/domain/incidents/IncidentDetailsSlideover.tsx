'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Incident } from './mockData';

interface Props {
  incident: Incident | null;
  onClose: () => void;
}

export default function IncidentDetailsSlideover({ incident, onClose }: Props) {
  return (
    <AnimatePresence>
      {incident && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
              zIndex: 100,
            }}
          />

          {/* Slideover */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 500,
              background: 'var(--bg-primary)',
              borderLeft: '1px solid var(--border)',
              zIndex: 101,
              boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: 24,
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-space-mono)',
                      color: 'var(--sky)',
                      fontSize: 14,
                    }}
                  >
                    {incident.id}
                  </span>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      background: 'rgba(255,255,255,0.1)',
                    }}
                  >
                    {incident.status}
                  </span>
                </div>
                <h2 style={{ margin: 0, fontSize: 20, color: 'var(--text)' }}>{incident.title}</h2>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--muted)',
                  fontSize: 24,
                  cursor: 'pointer',
                  padding: 4,
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* Meta */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>
                      Affected Service
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>
                      {incident.service}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>
                      Assignee
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>
                      {incident.assignee || 'Unassigned'}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>
                      Severity
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: 'var(--text)',
                        textTransform: 'capitalize',
                      }}
                    >
                      {incident.severity}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>
                      Time Created
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>
                      {new Date(incident.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* AI Summary Placeholder */}
                <div
                  style={{
                    background: 'rgba(99,102,241,0.05)',
                    border: '1px solid rgba(99,102,241,0.2)',
                    borderRadius: 12,
                    padding: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <span style={{ fontSize: 16 }}>✨</span>
                    <span style={{ fontWeight: 600, color: '#818cf8', fontSize: 14 }}>
                      AI Incident Summary
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.5 }}>
                    The telemetry indicates a rapid degradation in {incident.service}. This aligns
                    with historical patterns of resource exhaustion. It is highly recommended to
                    inspect the underlying kubernetes pods for OOMKilled events.
                  </p>
                </div>

                {/* Actions Placeholder */}
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: 'var(--text)',
                      marginBottom: 12,
                    }}
                  >
                    Quick Actions
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: 'var(--blue)',
                        color: 'white',
                        border: 'none',
                        borderRadius: 6,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Acknowledge
                    </button>
                    <button
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'var(--text)',
                        border: '1px solid var(--border)',
                        borderRadius: 6,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Open Runbook
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
