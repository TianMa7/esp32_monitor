import { useState, useEffect, useRef } from 'react';

export function usePlaceholderData(enabled: boolean, intervalMs: number = 50) {
  const [data, setData] = useState<Record<string, any> | null>(null);
  const timerRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }

    timerRef.current = window.setInterval(() => {
      timeRef.current += 1;
      const t = timeRef.current;

      const mockData = {
        type: 'telemetry',
        device_id: 'esp32-imu-001',
        device_uptime_ms: t * intervalMs,
        received_timestamp_ms: Date.now(),
        values: {
          accel_x: Math.sin(t * 0.1) + (Math.random() - 0.5) * 0.1,
          accel_y: Math.cos(t * 0.1) + (Math.random() - 0.5) * 0.1,
          accel_z: 9.81 + Math.sin(t * 0.05) * 0.2 + (Math.random() - 0.5) * 0.1,
          gyro_x: Math.sin(t * 0.2) * 10,
          gyro_y: Math.cos(t * 0.2) * 10,
          gyro_z: Math.sin(t * 0.15) * 5,
          pitch: Math.sin(t * 0.05) * 20,
          roll: Math.cos(t * 0.05) * 20,
          yaw: (t * 0.5) % 360,
        }
      };

      setData(mockData);
    }, intervalMs);

    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [enabled, intervalMs]);

  return data;
}
