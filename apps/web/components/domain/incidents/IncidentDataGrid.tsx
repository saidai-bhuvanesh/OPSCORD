'use client';

import React from 'react';
import { Incident } from './mockData';

interface Props {
  incidents: Incident[];
  onSelect: (incident: Incident) => void;
  selectedId?: string;
}

const severityColors = {
  critical: '#ef4444', // red
  high: '#f97316', // orange
  medium: '#eab308', // yellow
  low: '#3b82f6', // blue
};

const statusColors = {
  active: 'rgba(239,68,68,0.2)',
  investigating: 'rgba(245,158,11,0.2)',
  resolved: 'rgba(16,185,129,0.2)',
};

const statusTextColors = {
  active: '#f87171',
  investigating: '#fbbf24',
  resolved: '#34d399',
};

export default function IncidentDataGrid({ incidents, onSelect, selectedId }: Props) {
  if (incidents.length === 0) {
    return (
      <div
        style={{
          padding: 40,
          textAlign: 'center',
          color: 'var(--muted)',
          background: 'rgba(255,255,255,0.02)',
          borderRadius: 12,
          border: '1px solid var(--border)',
        }}
      >
        No incidents match the current filters.
      </div>
    );
  }

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <th
              style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--muted)', fontSize: 13 }}
            >
              ID
            </th>
            <th
              style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--muted)', fontSize: 13 }}
            >
              Title
            </th>
            <th
              style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--muted)', fontSize: 13 }}
            >
              Severity
            </th>
            <th
              style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--muted)', fontSize: 13 }}
            >
              Status
            </th>
            <th
              style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--muted)', fontSize: 13 }}
            >
              Service
            </th>
            <th
              style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--muted)', fontSize: 13 }}
            >
              Assignee
            </th>
            <th
              style={{
                padding: '12px 16px',
                fontWeight: 600,
                color: 'var(--muted)',
                fontSize: 13,
                textAlign: 'right',
              }}
            >
              Created At
            </th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => {
            const isSelected = selectedId === incident.id;
            return (
              <tr
                key={incident.id}
                onClick={() => onSelect(incident)}
                style={{
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer',
                  background: isSelected ? 'rgba(59,130,246,0.1)' : 'transparent',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) e.currentTarget.style.background = 'transparent';
                }}
              >
                <td
                  style={{
                    padding: '12px 16px',
                    fontFamily: 'var(--font-space-mono)',
                    fontSize: 13,
                    color: 'var(--sky)',
                  }}
                >
                  {incident.id}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'var(--text)',
                  }}
                >
                  {incident.title}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: severityColors[incident.severity],
                      }}
                    />
                    <span
                      style={{ fontSize: 13, textTransform: 'capitalize', color: 'var(--text)' }}
                    >
                      {incident.severity}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      borderRadius: 4,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      background: statusColors[incident.status],
                      color: statusTextColors[incident.status],
                    }}
                  >
                    {incident.status}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text)' }}>
                  {incident.service}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 13,
                    color: incident.assignee ? 'var(--text)' : 'var(--muted)',
                  }}
                >
                  {incident.assignee || 'Unassigned'}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 13,
                    color: 'var(--muted)',
                    textAlign: 'right',
                  }}
                >
                  {new Date(incident.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
