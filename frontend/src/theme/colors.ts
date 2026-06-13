export const themeColors = {
  background: "#1c1f21",
  surface: "#2f3337",
  surfaceElevated: "#3a3f44",

  textPrimary: "#ebebeb",
  textMuted: "#a8a8a8",

  primary: "#6d3aa6",
  primaryHover: "#8250c4",

  success: "#2d912d",
  warning: "#ca9a16",
  error: "#b5282d",

  chart: {
    x: "#ef4444",
    y: "#22c55e",
    z: "#3b82f6",

    purple: "#a78bfa",
    amber: "#f59e0b",
    cyan: "#06b6d4",
    pink: "#ec4899",
    lime: "#84cc16",
    orange: "#f97316",
  },
};

export const variableColorMap: Record<string, string> = {
  accel_x: themeColors.chart.x,
  accel_y: themeColors.chart.y,
  accel_z: themeColors.chart.z,

  gyro_x: "#f87171",
  gyro_y: "#4ade80",
  gyro_z: "#60a5fa",

  pitch: themeColors.chart.purple,
  roll: themeColors.chart.amber,
  yaw: themeColors.chart.cyan,

  temperature: themeColors.chart.orange,
  voltage: themeColors.chart.lime,
  current: themeColors.chart.pink,
};

