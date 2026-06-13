import React from 'react';
import { themeColors } from '../../theme/colors';

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  header?: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, sidebar, header }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: themeColors.background,
      color: themeColors.textPrimary,
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {header && (
        <header style={{
          height: '60px',
          borderBottom: `1px solid ${themeColors.surfaceElevated}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          backgroundColor: themeColors.surface
        }}>
          {header}
        </header>
      )}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {sidebar && (
          <aside style={{
            width: '300px',
            borderRight: `1px solid ${themeColors.surfaceElevated}`,
            padding: '20px',
            overflowY: 'auto',
            backgroundColor: themeColors.surface
          }}>
            {sidebar}
          </aside>
        )}
        <main style={{
          flex: 1,
          padding: '20px',
          overflowY: 'auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gridAutoRows: 'min-content',
          gap: '20px'
        }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

