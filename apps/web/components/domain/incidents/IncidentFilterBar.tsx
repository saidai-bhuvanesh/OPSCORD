'use client';

import React from 'react';
import { IncidentSeverity, IncidentStatus } from './mockData';

interface Props {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  severityFilter: IncidentSeverity | 'all';
  onSeverityChange: (val: IncidentSeverity | 'all') => void;
  statusFilter: IncidentStatus | 'all';
  onStatusChange: (val: IncidentStatus | 'all') => void;
  totalResults: number;
}

export default function IncidentFilterBar({
  searchTerm,
  onSearchChange,
  severityFilter,
  onSeverityChange,
  statusFilter,
  onStatusChange,
  totalResults,
}: Props) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        marginBottom: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1 }}>
        {/* Search */}
        <div style={{ position: 'relative', width: 280 }}>
          <span
            style={{ position: 'absolute', left: 12, top: 9, fontSize: 14, color: 'var(--muted)' }}
          >
            🔍
          </span>
          <input
            type="text"
            placeholder="Search incidents or services..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(0,0,0,0.2)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '8px 12px 8px 36px',
              color: 'var(--text)',
              fontSize: 14,
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'var(--blue)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
          />
        </div>

        {/* Severity Filter */}
        <select
          value={severityFilter}
          onChange={(e) => onSeverityChange(e.target.value as IncidentSeverity | 'all')}
          style={{
            background: 'rgba(0,0,0,0.2)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            padding: '8px 12px',
            color: 'var(--text)',
            fontSize: 14,
            outline: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as IncidentStatus | 'all')}
          style={{
            background: 'rgba(0,0,0,0.2)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            padding: '8px 12px',
            color: 'var(--text)',
            fontSize: 14,
            outline: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div style={{ fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--font-space-mono)' }}>
        {totalResults} RESULT{totalResults !== 1 ? 'S' : ''}
      </div>
    </div>
  );
}
