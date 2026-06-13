import React from 'react';
import { themeColors } from '../../theme/colors';

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  headerActions?: React.ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, children, headerActions }) => {
  return (
    <div style={{
      backgroundColor: themeColors.surface,
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      height: '100%',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: `1px solid ${themeColors.surfaceElevated}`,
        paddingBottom: '8px'
      }}>
        <h3 style={{ margin: 0, color: themeColors.textPrimary, fontSize: '1.1rem' }}>{title}</h3>
        {headerActions && <div>{headerActions}</div>}
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        {children}
      </div>
    </div>
  );
};

export default SectionCard;

