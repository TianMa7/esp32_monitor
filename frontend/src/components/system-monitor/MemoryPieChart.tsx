import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { themeColors } from '../../theme/colors';

const MemoryPieChart: React.FC = () => {
  const data = [
    { name: 'Used', value: 124560, color: themeColors.primary },
    { name: 'Free', value: 175440, color: themeColors.surfaceElevated },
  ];

  return (
    <div style={{ height: '110px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '80px', height: '80px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={25}
              outerRadius={35}
              paddingAngle={5}
              dataKey="value"
              cx="50%"
              cy="50%"
              stroke="none"
              isAnimationActive={false} // Disable animation to debug if it's an animation start state issue
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: themeColors.surface, border: 'none', borderRadius: '4px', fontSize: '10px' }}
              itemStyle={{ color: themeColors.textPrimary }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ textAlign: 'center', marginTop: '4px' }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>42%</div>
        <div style={{ fontSize: '0.65rem', color: themeColors.textMuted }}>Heap Usage</div>
      </div>
    </div>
  );
};

export default MemoryPieChart;
