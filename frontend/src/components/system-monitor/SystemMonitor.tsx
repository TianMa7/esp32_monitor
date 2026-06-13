import React from 'react';
import SectionCard from '../layout/SectionCard';
import DeviceInfoCard from './DeviceInfoCard';
import MemoryPieChart from './MemoryPieChart';
import CpuPieChart from './CpuPieChart';
import PlaceholderNotice from '../common/PlaceholderNotice';
import { themeColors } from '../../theme/colors';

const SystemMonitor: React.FC = () => {
  return (
    <SectionCard title="System Monitor">
      <PlaceholderNotice />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: themeColors.textMuted }}>Hardware info</h4>
          <DeviceInfoCard />
        </div>

        <div>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: themeColors.textMuted }}>Resource Usage</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <MemoryPieChart />
            <CpuPieChart coreId={0} load={45} />
            <CpuPieChart coreId={1} load={32} />
          </div>
        </div>

        <div>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: themeColors.textMuted }}>Tasks</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: themeColors.textMuted, borderBottom: `1px solid ${themeColors.surfaceElevated}` }}>
                <th style={{ padding: '8px 4px' }}>Name</th>
                <th style={{ padding: '8px 4px' }}>Status</th>
                <th style={{ padding: '8px 4px' }}>CPU %</th>
                <th style={{ padding: '8px 4px' }}>Stack (Used/Total)</th>
                <th style={{ padding: '8px 4px' }}>Prio</th>
                <th style={{ padding: '8px 4px' }}>Core</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'main', state: 'Running', cpu: '12.5', stack: '4096', used: '2048', prio: '5', core: '0' },
                { name: 'wifi', state: 'Blocked', cpu: '2.1', stack: '2048', used: '1024', prio: '3', core: '1' },
                { name: 'imu_task', state: 'Ready', cpu: '45.2', stack: '8192', used: '4096', prio: '10', core: '0' },
                { name: 'IDLE', state: 'Ready', cpu: '40.2', stack: '1024', used: '512', prio: '0', core: '1' }
              ].map(task => {
                const usedPct = (parseInt(task.used) / parseInt(task.stack)) * 100;

                return (
                  <tr key={task.name} style={{ borderBottom: `1px solid ${themeColors.surfaceElevated}44` }}>
                    <td style={{ padding: '8px 4px' }}>{task.name}</td>
                    <td style={{ padding: '8px 4px', fontSize: '0.75rem' }}>
                      <span style={{ 
                        padding: '2px 6px', 
                        borderRadius: '4px', 
                        backgroundColor: task.state === 'Running' ? `${themeColors.success}22` : themeColors.surface,
                        color: task.state === 'Running' ? themeColors.success : themeColors.textMuted
                      }}>
                        {task.state}
                      </span>
                    </td>
                    <td style={{ padding: '8px 4px' }}>{task.cpu}%</td>
                    <td style={{ padding: '8px 4px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '0.75rem' }}>{task.used} / {task.stack}</span>
                        <div style={{ 
                          width: '100%', 
                          height: '6px', 
                          backgroundColor: themeColors.surface, 
                          borderRadius: '3px', 
                          overflow: 'hidden',
                          border: `1px solid ${themeColors.surfaceElevated}`
                        }}>
                          <div style={{ 
                            width: `${usedPct}%`, 
                            height: '100%', 
                            backgroundColor: themeColors.primary 
                          }} />
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '8px 4px' }}>{task.prio}</td>
                    <td style={{ padding: '8px 4px' }}>{task.core}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </SectionCard>
  );
};

export default SystemMonitor;
