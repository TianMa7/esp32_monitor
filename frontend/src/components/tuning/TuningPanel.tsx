import React from 'react';
import SectionCard from '../layout/SectionCard';
import PlaceholderNotice from '../common/PlaceholderNotice';
import { themeColors } from '../../theme/colors';

const TuningPanel: React.FC = () => {
  const variables = [
    { name: 'pid_kp', label: 'PID Kp', value: '1.25', unit: '', type: 'number' },
    { name: 'pid_ki', label: 'PID Ki', value: '0.05', unit: '', type: 'number' },
    { name: 'target_angle', label: 'Target Angle', value: '0.0', unit: '°', type: 'number' },
    { name: 'enable_motor', label: 'Enable Motor', value: 'true', unit: '', type: 'boolean' },
  ];

  return (
    <SectionCard title="Variable Tuning">
      <PlaceholderNotice />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: themeColors.textMuted }}>Tune Variables</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {variables.map(v => (
              <div key={v.name} style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(120px, 1fr) 80px 1fr 60px',
                alignItems: 'center',
                gap: '12px',
                padding: '8px',
                backgroundColor: themeColors.surfaceElevated,
                borderRadius: '4px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{v.label}</span>
                  <span style={{ fontSize: '0.7rem', color: themeColors.textMuted }}>{v.name}</span>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '4px',
                  backgroundColor: themeColors.surface,
                  borderRadius: '4px',
                  border: `1px solid ${themeColors.surfaceElevated}`
                }}>
                  <span style={{ fontSize: '0.6rem', color: themeColors.textMuted, textTransform: 'uppercase' }}>Current</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{v.value}{v.unit}</span>
                </div>

                {v.type === 'boolean' ? (
                  <select
                    defaultValue={v.value}
                    style={{
                      backgroundColor: themeColors.surface,
                      border: `1px solid ${themeColors.surfaceElevated}`,
                      borderRadius: '4px',
                      padding: '4px 8px',
                      color: themeColors.textPrimary,
                      fontSize: '0.9rem',
                      width: '100%'
                    }}
                  >
                    <option value="true">true</option>
                    <option value="false">false</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    defaultValue={v.value}
                    style={{
                      backgroundColor: themeColors.surface,
                      border: `1px solid ${themeColors.surfaceElevated}`,
                      borderRadius: '4px',
                      padding: '4px 8px',
                      color: themeColors.textPrimary,
                      fontSize: '0.9rem',
                      width: '100%'
                    }}
                  />
                )}

                <button style={{
                  backgroundColor: themeColors.primary,
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '6px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}>
                  Set
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
};

export default TuningPanel;
