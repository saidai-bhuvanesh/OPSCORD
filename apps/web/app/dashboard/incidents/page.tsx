'use client';

import React, { useState, useMemo } from 'react';
import {
  MOCK_INCIDENTS,
  Incident,
  IncidentSeverity,
  IncidentStatus,
} from '../../../components/domain/incidents/mockData';
import IncidentDataGrid from '../../../components/domain/incidents/IncidentDataGrid';
import IncidentFilterBar from '../../../components/domain/incidents/IncidentFilterBar';
import IncidentDetailsSlideover from '../../../components/domain/incidents/IncidentDetailsSlideover';

export default function IncidentsWorkspacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<IncidentSeverity | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<IncidentStatus | 'all'>('all');

  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);

  const filteredIncidents = useMemo(() => {
    return MOCK_INCIDENTS.filter((incident) => {
      const matchesSearch =
        incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSeverity = severityFilter === 'all' || incident.severity === severityFilter;
      const matchesStatus = statusFilter === 'all' || incident.status === statusFilter;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [searchTerm, severityFilter, statusFilter]);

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
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px 0' }}>
          🚨 Incidents Workspace
        </h1>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Manage, triage, and resolve infrastructure anomalies in real-time.
        </p>
      </div>

      <IncidentFilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        severityFilter={severityFilter}
        onSeverityChange={setSeverityFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        totalResults={filteredIncidents.length}
      />

      <div style={{ flex: 1, minHeight: 0 }}>
        <IncidentDataGrid
          incidents={filteredIncidents}
          onSelect={setSelectedIncident}
          selectedId={selectedIncident?.id}
        />
      </div>

      <IncidentDetailsSlideover
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
      />
    </div>
  );
}
