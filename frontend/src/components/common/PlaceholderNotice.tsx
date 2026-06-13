import React from 'react';
import { themeColors } from '../../theme/colors';
import { Info } from 'lucide-react';

interface PlaceholderNoticeProps {
  message?: string;
}

const PlaceholderNotice: React.FC<PlaceholderNoticeProps> = ({ message = "Using placeholder data" }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      borderRadius: '4px',
      backgroundColor: `${themeColors.warning}22`,
      color: themeColors.warning,
      fontSize: '0.8rem',
      margin: '8px 0'
    }}>
      <Info size={14} />
      <span>{message}</span>
    </div>
  );
};

export default PlaceholderNotice;

