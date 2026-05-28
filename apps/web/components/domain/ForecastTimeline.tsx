'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const RechartsChart = dynamic(
  () =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    import('recharts').then((mod: any) => {
      const {
        LineChart,
        Line,
        XAxis,
        YAxis,
        CartesianGrid,
        Tooltip,
        ReferenceLine,
        ResponsiveContainer,
      } = mod;

      function Chart() {
        // Mock data for current and forecasted metrics
        const data = [
          { time: '10:00', cpu: 45, memory: 60 },
          { time: '10:15', cpu: 52, memory: 62 },
          { time: '10:30', cpu: 48, memory: 65 },
          { time: '10:45', cpu: 70, memory: 68 },
          { time: '11:00', cpu: 65, memory: 72 }, // Current time
          { time: '11:15', cpu: 85, memory: 78, isForecast: true },
          { time: '11:30', cpu: 95, memory: 85, isForecast: true },
          { time: '11:45', cpu: 98, memory: 92, isForecast: true }, // Predicted failure
        ];

        return (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="time"
                tick={{ fill: '#64748b', fontSize: 10 }}
                stroke="rgba(255,255,255,0.05)"
              />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} stroke="rgba(255,255,255,0.05)" />
              <Tooltip
                contentStyle={{
                  background: 'rgba(14,22,45,0.95)',
                  border: '1px solid rgba(124,58,237,0.3)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <ReferenceLine
                x="11:00"
                stroke="#7c3aed"
                strokeDasharray="3 3"
                label={{ position: 'top', value: 'NOW', fill: '#7c3aed', fontSize: 10 }}
              />
              <ReferenceLine
                x="11:45"
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{
                  position: 'insideTopLeft',
                  value: 'PREDICTED OOM',
                  fill: '#ef4444',
                  fontSize: 10,
                }}
              />
              <Line
                type="monotone"
                dataKey="memory"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      }
      return Chart;
    }),
  {
    ssr: false,
    loading: () => (
      <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Loading Forecast...
      </div>
    ),
  }
);

export default function ForecastTimeline() {
  return (
    <div style={{ marginTop: 16 }}>
      <RechartsChart />
    </div>
  );
}
