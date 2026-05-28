export type IncidentSeverity = 'critical' | 'high' | 'medium' | 'low';
export type IncidentStatus = 'active' | 'investigating' | 'resolved';

export interface Incident {
  id: string;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  service: string;
  createdAt: string;
  assignee?: string;
}

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: 'INC-084',
    title: 'API Gateway Latency Spike',
    severity: 'critical',
    status: 'active',
    service: 'api-gateway',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    assignee: 'Jane Doe',
  },
  {
    id: 'INC-083',
    title: 'Database Connection Pool Exhaustion',
    severity: 'high',
    status: 'investigating',
    service: 'auth-db',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    assignee: 'John Smith',
  },
  {
    id: 'INC-082',
    title: 'High Memory Usage on Worker Node',
    severity: 'medium',
    status: 'active',
    service: 'background-worker-1',
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: 'INC-081',
    title: 'Redis Cache Miss Rate Increase',
    severity: 'low',
    status: 'resolved',
    service: 'redis-cluster',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    assignee: 'Jane Doe',
  },
  {
    id: 'INC-080',
    title: 'Payment Webhook Failure',
    severity: 'critical',
    status: 'resolved',
    service: 'billing-service',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    assignee: 'Alice Wong',
  },
];
