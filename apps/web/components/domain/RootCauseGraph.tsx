import React from 'react';
import CauseNode from './CauseNode';
import ImpactFlow from './ImpactFlow';

export default function RootCauseGraph() {
  return (
    <div
      className="card"
      style={{
        borderRadius: 12,
        padding: 20,
        minHeight: 300,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>AI Root Cause Topology</div>

      <div
        style={{
          position: 'relative',
          flex: 1,
          width: '100%',
          background: 'rgba(5,10,20,0.4)',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <ImpactFlow x1={20} y1={50} x2={50} y2={30} />
        <ImpactFlow x1={20} y1={50} x2={50} y2={70} />
        <ImpactFlow x1={50} y1={30} x2={80} y2={50} />
        <ImpactFlow x1={50} y1={70} x2={80} y2={50} />

        <CauseNode x={20} y={50} title="K8s OOMKilled" type="root" />
        <CauseNode x={50} y={30} title="Memory Limit Cap" type="contributing" />
        <CauseNode x={50} y={70} title="Deploy #2847" type="contributing" />
        <CauseNode x={80} y={50} title="API Degradation" type="impact" />
      </div>
    </div>
  );
}
