import React from 'react';
import { themeColors } from '../../theme/colors';

const DeviceInfoCard: React.FC = () => {
  const info = {
    model: "ESP32-S3",
    revision: "1",
    cores: "2",
    flashSize: "8 MB",
    uptime: "00:45:12",
    rssi: "-62 dBm"
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.9rem' }}>
      {Object.entries(info).map(([key, value]) => (
        <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ color: themeColors.textMuted, fontSize: '0.75rem', textTransform: 'uppercase' }}>
            {key}
          </span>
          <span style={{ color: themeColors.textPrimary, fontWeight: 'medium' }}>
            {value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DeviceInfoCard;

