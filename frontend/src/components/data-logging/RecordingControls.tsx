import React from 'react';
import { themeColors } from '../../theme/colors';
import { Play, Square, FileText } from 'lucide-react';

const RecordingControls: React.FC = () => {
  const isRecording = false;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      backgroundColor: themeColors.surfaceElevated,
      borderRadius: '8px'
    }}>
      <button
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          borderRadius: '4px',
          border: 'none',
          backgroundColor: isRecording ? themeColors.error : themeColors.success,
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        {isRecording ? <Square size={16} /> : <Play size={16} />}
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <FileText size={14} color={themeColors.textMuted} />
          <span style={{ color: themeColors.textMuted }}>Session:</span>
          <span>imu_test_2026-06-12.csv</span>
        </div>
        <div style={{ fontSize: '0.75rem', color: themeColors.textMuted }}>
          Rows written: 0
        </div>
      </div>
    </div>
  );
};

export default RecordingControls;

