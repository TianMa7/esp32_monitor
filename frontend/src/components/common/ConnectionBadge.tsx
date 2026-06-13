import React from 'react';
import { themeColors } from '../../theme/colors';

interface ConnectionBadgeProps {
  connected: boolean;
  label?: string;
}

const ConnectionBadge: React.FC<ConnectionBadgeProps> = ({ connected, label }) => {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '4px 12px',
      borderRadius: '16px',
      backgroundColor: connected ? `${themeColors.success}22` : `${themeColors.error}22`,
      color: connected ? themeColors.success : themeColors.error,
      fontSize: '0.85rem',
      fontWeight: 'bold',
      border: `1px solid ${connected ? themeColors.success : themeColors.error}`
    }}>
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: connected ? themeColors.success : themeColors.error
      }} />
      {label || (connected ? 'CONNECTED' : 'DISCONNECTED')}
    </div>
  );
};

export default ConnectionBadge;

