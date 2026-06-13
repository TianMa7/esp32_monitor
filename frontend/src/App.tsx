import { useState, useEffect } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import DeviceDropdown from './components/devices/DeviceDropdown';
import SystemMonitor from './components/system-monitor/SystemMonitor';
import VariableTracker from './components/data-logging/VariableTracker';
import TuningPanel from './components/tuning/TuningPanel';
import ConnectionBadge from './components/common/ConnectionBadge';
import { themeColors } from './theme/colors';
import { usePlaceholderData } from './hooks/usePlaceholderData';
import { useRollingBuffer } from './hooks/useRollingBuffer';

function App() {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>("esp32-imu-001");
  const [dataMode, setDataMode] = useState<'static' | 'mock-live' | 'websocket'>('mock-live');

  // Milestone 2: Mock-live data
  const mockTelemetry = usePlaceholderData(dataMode === 'mock-live');
  const { data: telemetryHistory, addEntry: addTelemetry } = useRollingBuffer<any>(50);

  const [latestValues, setLatestValues] = useState<Record<string, string>>({
    accel_x: '0.00', accel_y: '0.00', accel_z: '0.00',
    gyro_x: '0.00', gyro_y: '0.00', gyro_z: '0.00',
    pitch: '0.00', roll: '0.00', yaw: '0.00'
  });

  useEffect(() => {
    if (dataMode === 'mock-live' && mockTelemetry) {
      addTelemetry({
        ...mockTelemetry.values,
        time: Date.now() // Use simple timestamp
      });
      setLatestValues(Object.fromEntries(
        Object.entries(mockTelemetry.values).map(([k, v]) => [k, (v as number).toFixed(2)])
      ));
    }
  }, [mockTelemetry, dataMode, addTelemetry]);

  return (
    <DashboardLayout
      header={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 style={{ margin: 0, fontSize: '1.25rem', color: themeColors.primary }}>ESP32 Monitor</h1>
            <div style={{ display: 'flex', gap: '4px' }}>
              {(['static', 'mock-live', 'websocket'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setDataMode(mode)}
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: dataMode === mode ? themeColors.primary : themeColors.surfaceElevated,
                    color: themeColors.textPrimary,
                    fontSize: '0.7rem',
                    cursor: 'pointer'
                  }}
                >
                  {mode.toUpperCase()}
                </button>
              ))}
            </div>
            <div style={{ padding: '2px 8px', borderRadius: '4px', backgroundColor: themeColors.surfaceElevated, fontSize: '0.75rem', color: themeColors.textMuted }}>
              v1.0.0-dev
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
              <span style={{ fontSize: '0.7rem', color: themeColors.textMuted }}>Backend Status</span>
              <ConnectionBadge connected={true} label="BACKEND ONLINE" />
            </div>
            <DeviceDropdown
              selectedDeviceId={selectedDeviceId}
              onSelectDevice={setSelectedDeviceId}
            />
          </div>
        </div>
      }
    >
      <VariableTracker 
        latestValues={latestValues}
        history={telemetryHistory}
        dataMode={dataMode}
      />
      <SystemMonitor />
      <TuningPanel />
    </DashboardLayout>
  );
}

export default App;
