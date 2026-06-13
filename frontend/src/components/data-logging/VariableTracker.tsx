import React from 'react';
import SectionCard from '../layout/SectionCard';
import PlaceholderNotice from '../common/PlaceholderNotice';
import { themeColors, variableColorMap } from '../../theme/colors';
import { BarChart2, Activity, X, PlusCircle, Play, Square } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface PlotConfig {
  id: string;
  title: string;
  variables: string[];
}

const PlotPanel: React.FC<{
  config: PlotConfig;
  history: any[];
  onRemove: () => void;
  onAddVariable: (variable: string) => void;
  onRemoveVariable: (variable: string) => void;
  onUpdateTitle: (title: string) => void;
}> = ({ config, history, onRemove, onAddVariable, onRemoveVariable, onUpdateTitle }) => {
  const [isRecording, setIsRecording] = React.useState(false);
  const [isEditingTitle, setIsEditingTitle] = React.useState(false);
  const [tempTitle, setTempTitle] = React.useState(config.title);
  const availableVariables = ['accel_x', 'accel_y', 'accel_z', 'gyro_x', 'gyro_y', 'gyro_z', 'pitch', 'roll', 'yaw'];

  return (
    <div style={{
      backgroundColor: themeColors.surfaceElevated,
      borderRadius: '8px',
      padding: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      minHeight: '200px' // Ensure container has height
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {isEditingTitle ? (
            <input
              autoFocus
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              onBlur={() => {
                setIsEditingTitle(false);
                onUpdateTitle(tempTitle);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setIsEditingTitle(false);
                  onUpdateTitle(tempTitle);
                }
              }}
              style={{
                backgroundColor: themeColors.surface,
                color: themeColors.textPrimary,
                border: `1px solid ${themeColors.primary}`,
                borderRadius: '4px',
                padding: '2px 6px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                outline: 'none'
              }}
            />
          ) : (
            <span
              onClick={() => setIsEditingTitle(true)}
              style={{ fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}
              title="Click to rename"
            >
              {config.title}
            </span>
          )}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {config.variables.map(v => (
              <span
                key={v}
                onClick={() => onRemoveVariable(v)}
                style={{
                  fontSize: '0.65rem',
                  color: variableColorMap[v] || themeColors.textMuted,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px',
                  cursor: 'pointer',
                  backgroundColor: `${themeColors.surface}88`,
                  padding: '1px 4px',
                  borderRadius: '3px'
                }}
              >
                ● {v} <X size={8} />
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <select
            onChange={(e) => {
              if (e.target.value) onAddVariable(e.target.value);
              e.target.value = "";
            }}
            style={{
              backgroundColor: themeColors.surface,
              color: themeColors.textPrimary,
              border: `1px solid ${themeColors.surface}`,
              borderRadius: '4px',
              fontSize: '0.7rem',
              padding: '2px 4px'
            }}
          >
            <option value="">Add...</option>
            {availableVariables.filter(v => !config.variables.includes(v)).map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <button
            onClick={() => setIsRecording(!isRecording)}
            title={isRecording ? "Stop Recording" : "Start Recording"}
            style={{
              background: 'none',
              border: 'none',
              color: isRecording ? themeColors.error : themeColors.success,
              cursor: 'pointer',
              padding: '2px',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {isRecording ? <Square size={16} fill={themeColors.error} /> : <Play size={16} fill={themeColors.success} />}
          </button>
          <button
            onClick={() => {
              if (isRecording) {
                alert("Cannot remove plot while recording is active. Please stop recording first.");
                return;
              }
              onRemove();
            }}
            title="Remove Plot"
            style={{
              background: 'none',
              border: 'none',
              color: isRecording ? themeColors.textMuted : themeColors.error,
              cursor: isRecording ? 'not-allowed' : 'pointer',
              padding: '2px',
              opacity: isRecording ? 0.5 : 1
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>
      <div style={{ flex: 1, minHeight: '140px', position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={themeColors.surface} vertical={false} />
            <XAxis dataKey="time" hide domain={['dataMin', 'dataMax']} />
            <YAxis
              stroke={themeColors.textMuted}
              fontSize={10}
              tickLine={false}
              axisLine={false}
              domain={['auto', 'auto']}
              width={35}
            />
            <Tooltip
              contentStyle={{ backgroundColor: themeColors.surface, border: 'none', borderRadius: '4px' }}
              itemStyle={{ fontSize: '10px' }}
              isAnimationActive={false}
              animationDuration={0}
            />
            {config.variables.map(v => (
              <Line
                key={v}
                type="linear" // Monotone can sometimes fail to render if data points are identical
                dataKey={v}
                stroke={variableColorMap[v] || themeColors.primary}
                dot={false}
                strokeWidth={2.5}
                isAnimationActive={false}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

interface VariableTrackerProps {
  latestValues: Record<string, string>;
  history: any[];
  dataMode: string;
}

const VariableTracker: React.FC<VariableTrackerProps> = ({ latestValues, history, dataMode }) => {
  const [plots, setPlots] = React.useState<PlotConfig[]>([
    { id: '1', title: 'Orientation', variables: ['pitch', 'roll', 'yaw'] },
    { id: '2', title: 'Accelerometer', variables: ['accel_x', 'accel_y', 'accel_z'] }
  ]);

  const addPlot = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setPlots([...plots, { id: newId, title: 'New Plot', variables: ['accel_x'] }]);
  };

  const removePlot = (id: string) => {
    setPlots(plots.filter(p => p.id !== id));
  };

  const addVariableToPlot = (plotId: string, variable: string) => {
    setPlots(plots.map(p => p.id === plotId ? { ...p, variables: [...p.variables, variable] } : p));
  };

  const removeVariableFromPlot = (plotId: string, variable: string) => {
    setPlots(plots.map(p => p.id === plotId ? { ...p, variables: p.variables.filter(v => v !== variable) } : p));
  };

  const updatePlotTitle = (plotId: string, newTitle: string) => {
    setPlots(plots.map(p => p.id === plotId ? { ...p, title: newTitle } : p));
  };

  const trackedVariables = [
    { name: 'accel_x', value: latestValues['accel_x'], unit: 'm/s²' },
    { name: 'accel_y', value: latestValues['accel_y'], unit: 'm/s²' },
    { name: 'accel_z', value: latestValues['accel_z'], unit: 'm/s²' },
    { name: 'gyro_x', value: latestValues['gyro_x'], unit: '°/s' },
    { name: 'gyro_y', value: latestValues['gyro_y'], unit: '°/s' },
    { name: 'gyro_z', value: latestValues['gyro_z'], unit: '°/s' },
    { name: 'pitch', value: latestValues['pitch'], unit: '°' },
    { name: 'roll', value: latestValues['roll'], unit: '°' },
    { name: 'yaw', value: latestValues['yaw'], unit: '°' },
  ];

  return (
    <SectionCard
      title="Variable Tracker"
      headerActions={
        <button
          onClick={addPlot}
          style={{
            background: themeColors.primary,
            border: 'none',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.8rem'
          }}
        >
          <PlusCircle size={14} /> New Plot
        </button>
      }
    >
      <PlaceholderNotice message={dataMode === 'mock-live' ? "Using mock-live data generated on interval" : "Using static placeholder data"} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.8rem', color: themeColors.textMuted, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={14} /> Latest Values
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '6px' }}>
            {trackedVariables.map(v => (
              <div key={v.name} style={{
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor: themeColors.surfaceElevated,
                borderLeft: `2px solid ${variableColorMap[v.name] || themeColors.primary}`,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <span style={{ fontSize: '0.6rem', color: themeColors.textMuted, textTransform: 'uppercase' }}>{v.name}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{v.value}</span>
                  <span style={{ fontSize: '0.6rem', color: themeColors.textMuted }}>{v.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.8rem', color: themeColors.textMuted, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart2 size={14} /> Concurrent Plots
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '12px'
          }}>
            {plots.map(plot => (
              <PlotPanel
                key={plot.id}
                config={plot}
                history={history}
                onRemove={() => removePlot(plot.id)}
                onAddVariable={(v) => addPlot ? addVariableToPlot(plot.id, v) : null}
                onRemoveVariable={(v) => removeVariableFromPlot(plot.id, v)}
                onUpdateTitle={(title) => updatePlotTitle(plot.id, title)}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
};

export default VariableTracker;
