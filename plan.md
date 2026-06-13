# ESP32 Local Development Dashboard Plan

## 0. Purpose of This Document

This document is a compact technical plan for building a local ESP32 development dashboard with GitHub Copilot assistance.

Use this file as the project planning source of truth. It defines scope, architecture, message schemas, UI modules, backend modules, ESP32 firmware expectations, visual style, and milestone order.

---

## 1. Project Goal

Build a locally hosted development dashboard for ESP32-based devices.

Primary first use case:

- IMU telemetry visualization
- live plotting
- CSV recording
- system monitoring
- variable/PID tuning

Future use cases:

- motor control debugging
- robotics telemetry
- battery/voltage monitoring
- arbitrary sensor dashboards
- multiple ESP32 chips/devices on the same LAN

The dashboard should be reusable and generic. IMU data is the first-class target, but the system must not be hardcoded only for IMU.

---

## 2. Non-Goals

This is a local developer tool, not a production web product.

Do not prioritize:

- public web deployment
- authentication
- cloud hosting
- SEO
- payment systems
- production user accounts
- multi-tenant security
- polished marketing website behavior

Only add these if explicitly requested later.

---

## 3. Stack

Use:

- ESP-IDF firmware for ESP32 devices
- Python FastAPI backend
- React + TypeScript + Vite frontend
- Recharts for initial plotting
- WebSockets for live telemetry/control
- CSV recording handled by backend

Development tools:

- CLion for `esp32/`
- PyCharm for `backend/`
- WebStorm for `frontend/`
- VS Code optional for viewing the full repo

---

## 4. Token-Efficient Copilot Rules

Use concise, directive prompts when asking GitHub Copilot or other coding assistants for help.

Preferred style:

```text
Build local ESP32 dashboard. React TS frontend. FastAPI backend. WebSocket data. Modular components. Placeholder data required.
```

Avoid verbose style:

```text
Please create a nice dashboard application that can display live data from my ESP32 and make sure that it is modular and easy to maintain...
```

Rules:

- Be concise.
- Use headings and bullet points.
- Preserve exact names, numbers, protocols, endpoints, and constraints.
- Never remove negations such as `not`, `never`, `avoid`, or `do not`.
- Prefer structured specifications over long prose.
- Ask for one milestone or one file at a time.
- Generate minimal working code first.
- Avoid production extras unless requested.
- Prefer typed interfaces.
- Prefer modular files.
- Keep UI placeholder-capable.

Copilot generation rules:

```text
- Build milestone by milestone.
- Do not add auth/cloud/deploy code.
- Prefer simple local dev code.
- Use TypeScript interfaces for all messages.
- Components receiving WebSocket data must support placeholder data.
- Keep state bounded with rolling buffers.
- Use Recharts for initial plots.
- Use FastAPI WebSockets.
- Use ESP-IDF native APIs.
- Avoid overengineering.
```

---

## 5. High-Level Architecture

```text
ESP32 device(s)
    ↓ WebSocket
Python FastAPI backend
    ↓ WebSocket / REST
React + TypeScript + Vite frontend
    ↓
Local browser dashboard
```

Responsibilities:

### ESP32

- Connect to Wi-Fi.
- Connect to backend WebSocket.
- Send `device_hello` registration message.
- Send telemetry.
- Send system monitor data when available.
- Receive commands.
- Apply valid variable/tuning updates.
- Reject invalid commands.
- Reconnect after disconnect.

### Backend

- Source of truth for connected devices.
- Source of truth for telemetry routing.
- Source of truth for recording state.
- Source of truth for analytics calculations.
- Receives ESP32 telemetry.
- Broadcasts telemetry to frontend clients.
- Receives frontend commands.
- Routes commands to target ESP32.
- Writes selected telemetry values to CSV.
- Provides simulated data for frontend/backend development.

### Frontend

- Displays selected device state.
- Displays live telemetry.
- Displays system monitor/task data.
- Displays IMU-specific panels.
- Displays dynamic plots.
- Lets user start/stop backend CSV recording.
- Lets user send variable/PID tuning commands.
- Maintains local UI state such as open plots and selected visible variables.

---

## 6. Architecture Rules

```text
- Backend owns: devices, telemetry routing, recording, analytics, command routing.
- Frontend owns: layout, open plots, selected visible variables, temporary input values.
- ESP32 owns: sensor sampling, firmware state, command application, command acknowledgement.
- All device-specific data must include device_id.
- All messages should include schema_version where practical.
- Dashboard must work with zero connected ESP32 devices using placeholder/mock data.
- Missing metrics must show N/A instead of breaking UI.
```

---

## 7. Repository Structure

```text
esp32-dashboard/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── DashboardLayout.tsx
│   │   │   │   └── SectionCard.tsx
│   │   │   │
│   │   │   ├── devices/
│   │   │   │   ├── DeviceSelector.tsx
│   │   │   │   └── DeviceCard.tsx
│   │   │   │
│   │   │   ├── system-monitor/
│   │   │   │   ├── SystemMonitor.tsx
│   │   │   │   ├── TaskTable.tsx
│   │   │   │   ├── CpuPieChart.tsx
│   │   │   │   ├── MemoryPieChart.tsx
│   │   │   │   └── DeviceInfoCard.tsx
│   │   │   │
│   │   │   ├── imu/
│   │   │   │   ├── ImuMonitor.tsx
│   │   │   │   ├── ImuValueCards.tsx
│   │   │   │   ├── ImuPlotGroup.tsx
│   │   │   │   └── OrientationDisplay.tsx
│   │   │   │
│   │   │   ├── tuning/
│   │   │   │   ├── TuningPanel.tsx
│   │   │   │   ├── VariableInputRow.tsx
│   │   │   │   └── TuningLog.tsx
│   │   │   │
│   │   │   ├── data-logging/
│   │   │   │   ├── VariableTracker.tsx
│   │   │   │   ├── VariableSelector.tsx
│   │   │   │   ├── CurrentValueTable.tsx
│   │   │   │   ├── PlotManager.tsx
│   │   │   │   ├── PlotPanel.tsx
│   │   │   │   ├── AnalyticsPanel.tsx
│   │   │   │   └── RecordingControls.tsx
│   │   │   │
│   │   │   └── common/
│   │   │       ├── ConnectionBadge.tsx
│   │   │       ├── PlaceholderNotice.tsx
│   │   │       └── StatusPill.tsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useDashboardWebSocket.ts
│   │   │   ├── usePlaceholderData.ts
│   │   │   ├── useRollingBuffer.ts
│   │   │   ├── useSelectedDevice.ts
│   │   │   └── useRecordingState.ts
│   │   │
│   │   ├── types/
│   │   │   ├── devices.ts
│   │   │   ├── messages.ts
│   │   │   ├── telemetry.ts
│   │   │   ├── tuning.ts
│   │   │   ├── analytics.ts
│   │   │   └── recording.ts
│   │   │
│   │   ├── theme/
│   │   │   └── colors.ts
│   │   │
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── websocket_manager.py
│   │   ├── models.py
│   │   ├── devices.py
│   │   ├── device_registry.py
│   │   ├── telemetry_store.py
│   │   ├── variable_registry.py
│   │   ├── analytics.py
│   │   ├── recording.py
│   │   └── csv_writer.py
│   │
│   ├── recordings/
│   ├── requirements.txt
│   └── README.md
│
├── esp32/
│   ├── main/
│   │   ├── main.c
│   │   ├── wifi.c
│   │   ├── wifi.h
│   │   ├── websocket_client.c
│   │   ├── websocket_client.h
│   │   ├── telemetry.c
│   │   ├── telemetry.h
│   │   ├── system_monitor.c
│   │   ├── system_monitor.h
│   │   ├── imu.c
│   │   ├── imu.h
│   │   ├── commands.c
│   │   └── commands.h
│   │
│   ├── CMakeLists.txt
│   └── sdkconfig
│
├── .gitignore
├── README.md
└── plan.md
```

---

## 8. Placeholder and Data Mode Requirement

Every UI component that depends on WebSocket data must support placeholder data.

Use one shared mode type:

```ts
export type DataMode = "static" | "mock-live" | "websocket";
```

Modes:

### Static

- Fixed sample data.
- Used for layout development.
- No timers.
- No backend.
- No ESP32.

### Mock-Live

- Generated fake data on intervals.
- Used to test live plots/cards without backend or ESP32.
- Should mimic real telemetry shape.

### WebSocket

- Real data from backend.
- Backend may receive real ESP32 data or simulator data.

Rule:

```text
Dashboard must look functional before ESP32 firmware is complete.
```

---

## 9. Multi-Device Support

The dashboard must support multiple ESP32 devices/chips.

Rules:

```text
- Every ESP32 has unique device_id.
- Every telemetry message includes device_id.
- Backend tracks all connected/known devices.
- Frontend DeviceSelector lists known devices.
- User selects active device.
- All dashboard modules filter by selected device.
```

Recommended type:

```ts
export type DeviceInfo = {
  device_id: string;
  name: string;
  chip_model: string;
  ip_address?: string;
  firmware_version?: string;
  capabilities: string[];
  connected: boolean;
  last_seen_ms: number;
};
```

---

## 10. Device Discovery Strategy

Do not start with true network scanning.

First version discovery:

```text
ESP32 connects to backend.
ESP32 sends device_hello.
Backend stores device.
Frontend displays device in DeviceSelector.
```

This is reliable and avoids LAN firewall/router issues.

Future optional discovery:

```text
- mDNS discovery
- UDP broadcast discovery
- manual IP add
- scan known subnet range
```

Do not implement advanced discovery until the basic WebSocket registration flow works.

---

## 11. Message Schema Rules

General rules:

```text
- Use JSON first.
- Include schema_version.
- Include type.
- Include device_id for device-specific messages.
- Backend adds received_timestamp_ms.
- ESP32 may include device_uptime_ms.
- Frontend should use received_timestamp_ms for plotting by default.
```

Reason:

ESP32 timestamps may not match laptop time. Backend timestamps are easier for first working version.

---

## 12. WebSocket Endpoints

Backend should expose:

```text
GET /api/health
GET /api/devices
WS  /ws/dashboard
WS  /ws/device
```

### `/api/health`

Returns backend status.

```json
{
  "status": "ok"
}
```

### `/api/devices`

Returns known device list.

### `/ws/dashboard`

Used by browser dashboard clients.

Responsibilities:

- Send telemetry to frontend.
- Send device list updates.
- Send recording status updates.
- Send analytics updates.
- Receive commands from frontend.

### `/ws/device`

Used by ESP32 devices.

Responsibilities:

- Receive device hello.
- Receive telemetry.
- Receive system monitor data.
- Send commands to ESP32.

---

## 13. Core Message Types

### Device Hello

```json
{
  "schema_version": 1,
  "type": "device_hello",
  "device_id": "esp32-imu-001",
  "name": "IMU Test Board",
  "chip_model": "ESP32-S3",
  "firmware_version": "0.1.0",
  "capabilities": ["imu", "system_monitor", "variable_tuning"],
  "device_uptime_ms": 12345
}
```

### Telemetry

```json
{
  "schema_version": 1,
  "type": "telemetry",
  "device_id": "esp32-imu-001",
  "device_uptime_ms": 123456,
  "received_timestamp_ms": 1710000000000,
  "values": {
    "accel_x": 0.01,
    "accel_y": -0.02,
    "accel_z": 9.81,
    "gyro_x": 0.15,
    "gyro_y": -0.03,
    "gyro_z": 0.01,
    "pitch": 1.2,
    "roll": -0.7,
    "yaw": 82.4
  }
}
```

### System Monitor

```json
{
  "schema_version": 1,
  "type": "system_monitor",
  "device_id": "esp32-imu-001",
  "device_uptime_ms": 123456,
  "received_timestamp_ms": 1710000000000,
  "chip": {
    "model": "ESP32-S3",
    "cores": 2,
    "revision": 1,
    "flash_size_bytes": 8388608
  },
  "memory": {
    "free_heap": 123456,
    "min_free_heap": 100000,
    "total_heap": 300000
  },
  "wifi": {
    "rssi": -55
  },
  "tasks": [
    {
      "name": "main",
      "runtime_pct": 32.5,
      "stack_high_water_mark": 2048,
      "priority": 5,
      "core": 0,
      "state": "running"
    }
  ]
}
```

### Variable Registry

```json
{
  "schema_version": 1,
  "type": "variable_registry",
  "device_id": "esp32-imu-001",
  "variables": [
    {
      "name": "pid_kp",
      "label": "PID Kp",
      "type": "number",
      "unit": "",
      "writable": true,
      "min": 0,
      "max": 100,
      "requires_confirmation": false
    },
    {
      "name": "accel_x",
      "label": "Acceleration X",
      "type": "number",
      "unit": "m/s^2",
      "writable": false
    }
  ]
}
```

### Set Variable Command

```json
{
  "schema_version": 1,
  "type": "command",
  "command": "set_variable",
  "device_id": "esp32-imu-001",
  "target": "pid_kp",
  "value": 1.25
}
```

### Command Acknowledgement

```json
{
  "schema_version": 1,
  "type": "command_ack",
  "device_id": "esp32-imu-001",
  "command": "set_variable",
  "target": "pid_kp",
  "status": "applied",
  "value": 1.25,
  "message": "pid_kp updated"
}
```

### Recording Command

```json
{
  "schema_version": 1,
  "type": "recording_command",
  "action": "start",
  "device_id": "esp32-imu-001",
  "variables": ["accel_x", "accel_y", "accel_z", "gyro_x", "gyro_y", "gyro_z"],
  "filename_prefix": "imu_test"
}
```

### Recording Status

```json
{
  "schema_version": 1,
  "type": "recording_status",
  "device_id": "esp32-imu-001",
  "recording": true,
  "filename": "recordings/imu_test_2026-06-12_222200.csv",
  "rows_written": 1280
}
```

### Analytics

```json
{
  "schema_version": 1,
  "type": "analytics",
  "device_id": "esp32-imu-001",
  "received_timestamp_ms": 1710000000000,
  "window_ms": 5000,
  "metrics": {
    "gyro_x": {
      "mean": -1.2,
      "min": -5.4,
      "max": 2.1,
      "std": 0.8,
      "sample_rate_hz": 98.7
    }
  }
}
```

---

## 14. Frontend Module: Device Selector

Purpose:

```text
Show connected/known ESP32 devices and allow user to select active device.
```

Display:

- Device name
- Device ID
- Chip model
- IP address if known
- Connection status
- Last seen time
- Firmware version
- Capabilities

Behavior:

- If no devices are connected, show placeholder device in static/mock mode.
- Active device controls data shown in the rest of dashboard.
- Device disconnect should not clear historical plots immediately.

Component:

```text
DeviceSelector.tsx
```

---

## 15. Frontend Module: System Monitor / Task Manager

Purpose:

```text
Show ESP32 runtime health, memory, task usage, uptime, connection, and chip-specific data.
```

Views:

### Pie Charts

- CPU/task runtime share if available
- Memory distribution
- Heap usage

### Task-Manager Style List

Columns:

- task name
- CPU/runtime percentage
- stack high-water mark
- priority
- core ID
- task state

### Device Info Panel

Fields:

- chip model
- chip revision
- core count
- flash size
- free heap
- minimum free heap
- uptime
- Wi-Fi RSSI
- backend connection state
- ESP32 connection state

Important ESP-IDF rule:

```text
Some task/runtime statistics require ESP-IDF/FreeRTOS config options. If unavailable, show N/A.
```

Do not block dashboard development on system stats.

---

## 16. Frontend Module: IMU Monitor

Purpose:

```text
Display IMU-specific live data clearly while still using generic telemetry structures.
```

Primary variables:

- accel_x
- accel_y
- accel_z
- gyro_x
- gyro_y
- gyro_z
- mag_x if available
- mag_y if available
- mag_z if available
- pitch
- roll
- yaw
- quaternion_w if available
- quaternion_x if available
- quaternion_y if available
- quaternion_z if available
- imu_temperature if available
- sample_rate_hz

Views:

- Numeric cards for latest acceleration values
- Numeric cards for latest gyroscope values
- Numeric cards for pitch/roll/yaw
- Line plots for acceleration
- Line plots for gyroscope
- Line plots for orientation
- Optional orientation display

Future improvement:

- 3D orientation viewer

Do not implement 3D orientation in v1 unless explicitly requested.

---

## 17. Frontend Module: PID / Bidirectional Variable Tuning

Purpose:

```text
Allow browser to view and update writable variables on ESP32.
```

This module must support PID variables and general tunable variables.

Example variables:

- pid_kp
- pid_ki
- pid_kd
- target_speed
- target_angle
- control_enabled
- sample_rate_hz
- filter_cutoff_hz

Each variable row should show:

- name
- label
- current value
- new value input
- unit
- type
- min/max if known
- writable status
- last updated timestamp
- apply button
- pending/applied/rejected/error status

Flow:

```text
User enters value.
Frontend validates min/max/type.
Frontend sends set_variable command.
Backend validates min/max/type.
Backend forwards command to ESP32.
ESP32 validates again.
ESP32 applies or rejects.
ESP32 sends command_ack.
Frontend updates row and log.
```

Safety rules:

```text
- Frontend validates before sending.
- Backend validates again.
- ESP32 validates again.
- Invalid values must be rejected.
- Rejected values must be shown in logs.
- Dangerous variables may require confirmation.
```

---

## 18. Frontend Module: Data Logging / Variable Tracker

Purpose:

```text
Track arbitrary variables streamed by ESP32.
Allow user to select variables, view latest values, open plots, and inspect analytics.
```

Requirements:

- Dropdown/multiselect for variables.
- Variables come from variable registry or placeholder data.
- Show current value table.
- User can click button to open plot for selected variable(s).
- Multiple graph panels can be displayed at once.
- Each graph panel can contain multiple variables.
- User can add/remove variables from each graph.
- User can close individual graphs.
- User can pause/resume graph updates.
- User can clear graph data.

Example graph panels:

```text
Graph 1: accel_x, accel_y, accel_z
Graph 2: gyro_x, gyro_y, gyro_z
Graph 3: pitch, roll, yaw
Graph 4: voltage, current
```

Use rolling buffers:

```text
Default points per visible variable: 500
Avoid unbounded frontend memory growth.
```

---

## 19. Plotting Rules

Use Recharts for v1.

Rules:

```text
- Use LineChart for time-series telemetry.
- Use PieChart for system monitor summaries.
- Disable point dots for dense line charts.
- Keep chart data bounded with rolling buffers.
- Do not render every high-rate IMU packet if it causes lag.
- Downsample/throttle display data when needed.
```

Rates:

```text
ESP32 sampling rate: may be high.
Backend receive rate: may be high.
CSV recording rate: can preserve selected higher-rate data.
Frontend display rate: target 20-60 Hz max.
Chart render updates: throttle if needed.
```

Important:

```text
Frontend should not necessarily render every telemetry packet.
Backend or frontend may downsample display data.
CSV recording may preserve more raw data than UI displays.
```

---

## 20. Data Analytics

Purpose:

```text
Show processed values calculated by backend.
```

Analytics may appear inside Variable Tracker.

Backend-calculated metrics:

- min
- max
- mean
- standard deviation
- moving average
- rate of change
- RMS
- sample frequency
- missing packet count
- overshoot
- settling time
- steady-state error

Frontend display:

- variable name
- selected time window
- computed metrics
- timestamp of last calculation

Rule:

```text
Raw plotting may be frontend-side. Heavier analytics should come from backend.
```

---

## 21. CSV Recording

CSV recording is handled by backend.

UI requirement:

```text
Dashboard has Start Recording and Stop Recording buttons.
```

Flow:

```text
User selects active device.
User selects variables.
User clicks Start Recording.
Frontend sends recording_command start.
Backend opens CSV file.
Backend appends selected telemetry variables.
User clicks Stop Recording.
Backend closes CSV file.
Frontend shows saved filename/path and rows written.
```

Recommended CSV format for IMU/fixed variable sessions: wide format.

Example:

```csv
timestamp_ms,device_id,accel_x,accel_y,accel_z,gyro_x,gyro_y,gyro_z,pitch,roll,yaw
1710000000000,esp32-imu-001,0.01,-0.02,9.81,0.15,-0.03,0.01,1.2,-0.7,82.4
```

Rules:

```text
- CSV variables are fixed at recording start.
- Changing recorded variables requires stop/start.
- Recording is per selected device.
- Backend should report recording status and rows_written.
- Store files under backend/recordings/.
- Do not commit recordings by default.
```

---

## 22. Theme and Color Palette

Use dark-mode-first design.

User-selected base palette:

```ts
export const baseColors = {
  background: "#1c1f21",
  textPrimary: "#ebebeb",
  surface: "#2f3337",

  primary: "#6d3aa6",
  success: "#2d912d",
  warning: "#ca9a16",
  error: "#b5282d",
};
```

Interpretation:

- `#1c1f21`: app background
- `#ebebeb`: primary text
- `#2f3337`: cards/panels
- `#6d3aa6`: primary purple accent
- `#2d912d`: success/connected
- `#ca9a16`: warning
- `#b5282d`: error/disconnected

Full theme suggestion:

```ts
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
```

Color usage:

```text
- background: main app background
- surface: cards, panels, plot containers
- surfaceElevated: dropdowns, modals, selected panels
- textPrimary: main text
- textMuted: labels, timestamps, units
- primary: selected device, active tabs, main buttons
- success: connected, recording active, command applied
- warning: high CPU, low heap warning, delayed telemetry
- error: disconnected, command failed, packet loss
- chart.x/chart.y/chart.z: IMU axes
- remaining chart colors: extra variables and multi-line plots
```

IMU color convention:

```ts
export const variableColorMap = {
  accel_x: "#ef4444",
  accel_y: "#22c55e",
  accel_z: "#3b82f6",

  gyro_x: "#f87171",
  gyro_y: "#4ade80",
  gyro_z: "#60a5fa",

  pitch: "#a78bfa",
  roll: "#f59e0b",
  yaw: "#06b6d4",

  temperature: "#f97316",
  voltage: "#84cc16",
  current: "#ec4899",
};
```

Palette selection guidance:

```text
- Use 8-12 reusable UI colors.
- Keep UI colors stable and semantic.
- Use brighter chart colors than base UI colors for readability.
- Keep X/Y/Z axis colors consistent.
- Do not rely on red/green alone for critical status; pair with text/icons.
```

---

## 23. Backend Modules

### `main.py`

Responsibilities:

- Create FastAPI app.
- Add CORS for local development.
- Register REST routes.
- Register WebSocket routes.

### `websocket_manager.py`

Responsibilities:

- Track dashboard WebSocket clients.
- Track device WebSocket clients.
- Broadcast telemetry to dashboards.
- Route commands from dashboard to ESP32.

### `device_registry.py`

Responsibilities:

- Store known devices.
- Track connected/disconnected state.
- Track last seen timestamp.
- Store chip info and capabilities.

### `telemetry_store.py`

Responsibilities:

- Store recent telemetry in memory.
- Provide rolling buffers for analytics.
- Keep memory bounded.

### `variable_registry.py`

Responsibilities:

- Store known variables per device.
- Store writable/read-only status.
- Store min/max/type/unit metadata.

### `analytics.py`

Responsibilities:

- Compute backend-side metrics.
- Use recent telemetry windows.
- Emit analytics messages to frontend.

### `recording.py` and `csv_writer.py`

Responsibilities:

- Start/stop CSV recordings.
- Write selected variables.
- Use wide CSV format for selected session variables.
- Track rows written.
- Report recording status.

---

## 24. ESP32 Firmware Plan

Responsibilities:

- Initialize NVS.
- Connect to Wi-Fi.
- Connect to backend WebSocket.
- Send device_hello.
- Send IMU telemetry.
- Send system monitor data where available.
- Send variable registry.
- Receive set_variable commands.
- Validate commands.
- Apply valid values.
- Send command acknowledgements.
- Reconnect if disconnected.

Important:

```text
ESP32 should connect to laptop LAN IP, not localhost.
```

Example:

```text
ws://192.168.1.50:8000/ws/device
```

System monitor stats:

```text
Some ESP-IDF task/runtime data may require FreeRTOS config options.
Firmware should send available metrics and omit unavailable metrics.
Frontend should show N/A for missing values.
```

---

## 25. Networking Notes

Important rules:

```text
- localhost on ESP32 means ESP32 itself, not laptop.
- ESP32 must use laptop LAN IP address.
- Laptop firewall may need to allow inbound port 8000.
- ESP32 and laptop should be on same Wi-Fi/LAN.
- Campus or isolated networks may block device-to-device traffic.
```

If connection fails:

```text
1. Confirm laptop IP.
2. Confirm backend runs with --host 0.0.0.0.
3. Confirm firewall allows port 8000.
4. Confirm ESP32 and laptop are on same network.
5. Try phone hotspot or private router if campus Wi-Fi blocks LAN clients.
```

---

## 26. Local Development Commands

### Backend

macOS/Linux:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install fastapi uvicorn
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install fastapi uvicorn
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Frontend Dependencies

```bash
npm install recharts
```

---

## 27. Suggested `.gitignore`

```gitignore
# General
.DS_Store
Thumbs.db

# JetBrains
.idea/
*.iml

# Frontend
frontend/node_modules/
frontend/dist/
frontend/.vite/
frontend/npm-debug.log*
frontend/yarn-debug.log*
frontend/yarn-error.log*

# Backend
backend/__pycache__/
backend/**/*.pyc
backend/.pytest_cache/
backend/.venv/
backend/venv/
backend/env/
backend/recordings/

# ESP-IDF
esp32/build/
esp32/.idf/

# Environment variables and secrets
.env
backend/.env
frontend/.env
esp32/secrets.h
```

---

## 28. Development Milestones

### Milestone 1: Static Frontend Shell

Goal:

```text
Create dashboard UI using static placeholder data only.
```

Tasks:

- Create Vite React TypeScript frontend.
- Add dark theme colors.
- Add layout/cards.
- Add placeholder DeviceSelector.
- Add placeholder SystemMonitor.
- Add placeholder ImuMonitor.
- Add placeholder VariableTracker.
- Add placeholder RecordingControls.

Done when:

```text
Dashboard looks complete at localhost:5173 with no backend and no ESP32.
```

---

### Milestone 2: Mock-Live Frontend Data

Goal:

```text
Make dashboard feel live without backend.
```

Tasks:

- Add `DataMode`.
- Add `mock-live` mode.
- Generate fake IMU data.
- Update plots/cards live.
- Support selected mock device.

Done when:

```text
IMU plots move using generated data without backend or ESP32.
```

---

### Milestone 3: Backend Health + Device Registry

Goal:

```text
Create backend foundation.
```

Tasks:

- Create FastAPI backend.
- Add `/api/health`.
- Add `/api/devices`.
- Add in-memory device registry.
- Add simulated device in dev mode if useful.

Done when:

```text
Frontend can fetch backend health and device list.
```

---

### Milestone 4: Backend WebSocket Simulation

Goal:

```text
Stream fake backend telemetry to frontend.
```

Tasks:

- Add `/ws/dashboard`.
- Backend emits fake IMU data.
- Frontend receives WebSocket data.
- DeviceSelector shows simulated device.
- IMU monitor updates from backend messages.

Done when:

```text
Dashboard plots backend-simulated IMU data over WebSocket.
```

---

### Milestone 5: CSV Recording with Simulated Data

Goal:

```text
Prove recording before integrating ESP32.
```

Tasks:

- Add recording start/stop messages.
- Backend writes CSV from simulated telemetry.
- Frontend shows recording state.
- Frontend shows rows written and filename.

Done when:

```text
Backend records simulated IMU data to CSV and stops cleanly.
```

---

### Milestone 6: ESP32 Device Hello

Goal:

```text
Connect real ESP32 to backend.
```

Tasks:

- ESP32 joins Wi-Fi.
- ESP32 connects to `/ws/device`.
- ESP32 sends `device_hello`.
- Backend registers device.
- Frontend DeviceSelector shows real ESP32.

Done when:

```text
Real ESP32 appears in dashboard device list.
```

---

### Milestone 7: Real IMU Telemetry

Goal:

```text
Plot real ESP32 IMU data.
```

Tasks:

- ESP32 reads IMU.
- ESP32 sends telemetry.
- Backend forwards telemetry.
- Frontend filters by selected device.
- Frontend plots accel/gyro/orientation data.
- CSV recording works with real IMU values.

Done when:

```text
Dashboard plots real ESP32 IMU data and records it to CSV.
```

---

### Milestone 8: Variable/PID Tuning

Goal:

```text
Send bidirectional variable updates.
```

Tasks:

- ESP32 sends variable registry.
- Dashboard shows writable variables.
- User edits variable.
- Backend forwards command.
- ESP32 applies/rejects command.
- Frontend logs acknowledgement.

Done when:

```text
Dashboard changes at least one ESP32 variable and displays ack result.
```

---

### Milestone 9: System Monitor / Task Manager

Goal:

```text
Show ESP32 runtime health data.
```

Tasks:

- ESP32 sends available chip/memory/task data.
- Backend forwards system monitor messages.
- Frontend shows pie charts and task table.
- Missing values show N/A.

Done when:

```text
Dashboard shows available ESP32 system data without crashing on unavailable metrics.
```

---

### Milestone 10: Analytics

Goal:

```text
Show backend-processed metrics.
```

Tasks:

- Backend computes metrics over recent telemetry.
- Backend sends analytics messages.
- Frontend AnalyticsPanel displays metrics.

Done when:

```text
Dashboard shows min/max/mean/std/sample rate for selected variables.
```

---

## 29. What to Delay Until Later

Do not implement these in v1 unless explicitly requested:

- true LAN scanning
- mDNS discovery
- UDP discovery
- 3D orientation viewer
- advanced analytics
- full database storage
- public deployment
- authentication
- custom resizable dashboard layout
- plot image export
- multi-session recording manager UI

---

## 30. First Complete Version Definition of Done

The first useful version is complete when:

```text
- Frontend runs locally on port 5173.
- Backend runs locally on port 8000.
- Dashboard works in static/mock-live mode without ESP32.
- Backend can simulate telemetry over WebSocket.
- CSV recording works with simulated data.
- ESP32 connects and sends device_hello.
- DeviceSelector shows real ESP32.
- ESP32 streams IMU telemetry.
- Dashboard plots real IMU data.
- User can open multiple graph panels.
- User can start/stop CSV recording for selected variables.
- CSV file is saved by backend.
```

---

## 31. Compact Copilot Prompt for Project Start

Use this when asking Copilot to begin:

```text
Build local ESP32 dev dashboard. Stack: React + Vite + TypeScript frontend, FastAPI backend, ESP-IDF device. Localhost/LAN only. No auth/cloud/deploy.

Start Milestone 1 only: static frontend shell. Use dark theme. Modular components. Add DeviceSelector, SystemMonitor, ImuMonitor, VariableTracker, RecordingControls. Use placeholder data. No backend yet.
```

---

## 32. Compact Copilot Prompt for Backend Start

```text
Build FastAPI backend for local ESP32 dashboard. Add /api/health, /api/devices, /ws/dashboard, /ws/device. Use in-memory device registry. Support device_hello, telemetry, recording_status. Keep code modular. No database/auth/deploy.
```

---

## 33. Compact Copilot Prompt for ESP32 Start

```text
Build ESP-IDF WebSocket client. Connect Wi-Fi. Connect to ws://<laptop-ip>:8000/ws/device. Send device_hello. Send fake IMU telemetry every 50ms. Receive set_variable command. Send command_ack. Reconnect on disconnect.
```

---

## 34. Final Guidance

Build in this order:

```text
1. Static UI placeholders.
2. Mock-live frontend data.
3. Backend health/device registry.
4. Backend WebSocket simulator.
5. CSV recording with simulated data.
6. ESP32 device registration.
7. Real IMU telemetry.
8. Variable tuning.
9. System monitor.
10. Analytics.
```

Avoid starting with ESP32 firmware first. Build the dashboard and backend simulator first, then connect hardware.
