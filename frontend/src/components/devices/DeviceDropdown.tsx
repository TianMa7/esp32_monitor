import React, { useState } from 'react';
import type { DeviceInfo } from '../../types/devices';
import { themeColors } from '../../theme/colors';
import { ChevronDown, Cpu, Wifi } from 'lucide-react';
import ConnectionBadge from '../common/ConnectionBadge';

const MOCK_DEVICES: DeviceInfo[] = [
  {
    device_id: "esp32-imu-001",
    name: "IMU Test Board",
    chip_model: "ESP32-S3",
    firmware_version: "0.1.0",
    ip_address: "192.168.1.105",
    capabilities: ["imu", "system_monitor", "variable_tuning"],
    connected: true,
    last_seen_ms: Date.now()
  },
  {
    device_id: "esp32-motor-v2",
    name: "Motor Controller",
    chip_model: "ESP32-S2",
    firmware_version: "1.2.3",
    ip_address: "192.168.1.110",
    capabilities: ["motor", "system_monitor"],
    connected: false,
    last_seen_ms: Date.now() - 3600000
  }
];

interface DeviceDropdownProps {
  selectedDeviceId: string | null;
  onSelectDevice: (deviceId: string) => void;
}

const DeviceDropdown: React.FC<DeviceDropdownProps> = ({ selectedDeviceId, onSelectDevice }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedDevice = MOCK_DEVICES.find(d => d.device_id === selectedDeviceId);

  return (
    <div style={{ position: 'relative' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '2px',
          cursor: 'pointer'
        }}
      >
        <span style={{ fontSize: '0.7rem', color: themeColors.textMuted }}>Active Device</span>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: themeColors.surfaceElevated,
          padding: '2px 8px',
          borderRadius: '4px',
          border: `1px solid ${isOpen ? themeColors.primary : 'transparent'}`
        }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: themeColors.textPrimary }}>
            {selectedDevice ? selectedDevice.name : 'Select Device'}
          </span>
          {selectedDevice && (
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: selectedDevice.connected ? themeColors.success : themeColors.error
            }} />
          )}
          <ChevronDown size={14} color={themeColors.textMuted} />
        </div>
      </div>

      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10 }}
          />
          <div style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            width: '300px',
            backgroundColor: themeColors.surfaceElevated,
            borderRadius: '8px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
            zIndex: 11,
            overflow: 'hidden',
            border: `1px solid ${themeColors.surfaceElevated}`
          }}>
            <div style={{ padding: '8px', backgroundColor: themeColors.surface, borderBottom: `1px solid ${themeColors.surfaceElevated}`, fontSize: '0.8rem', color: themeColors.textMuted }}>
              Available Devices
            </div>
            {MOCK_DEVICES.map(device => (
              <div
                key={device.device_id}
                onClick={() => {
                  onSelectDevice(device.device_id);
                  setIsOpen(false);
                }}
                style={{
                  padding: '12px',
                  cursor: 'pointer',
                  backgroundColor: selectedDeviceId === device.device_id ? `${themeColors.primary}22` : 'transparent',
                  borderBottom: `1px solid ${themeColors.surfaceElevated}`,
                  transition: 'background-color 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{device.name}</span>
                  <ConnectionBadge connected={device.connected} />
                </div>
                <div style={{ fontSize: '0.75rem', color: themeColors.textMuted, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Cpu size={12} /> {device.chip_model}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Wifi size={12} /> {device.ip_address}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DeviceDropdown;
