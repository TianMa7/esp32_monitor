# Refinements and Additional Changes (Beyond Original Plan)

This document tracks UI/UX refinements and feature additions made during development that were not explicitly detailed in the original `plan.md`.

## UI & Layout
- **Header-Based Device Selection**: Replaced the dedicated sidebar with a compact, persistent dropdown in the top navigation bar.
- **Improved Header density**: Aligned Backend Status and Active Device selection in a unified status area.
- **Unified Dashboard Grid**: Removed the sidebar to allow main dashboard components to occupy the full width of the screen.

## Variable Tracker (Integrated Monitoring)
- **Consolidated IMU Monitoring**: Removed the dedicated IMU monitor module; IMU data is now handled generically by the Variable Tracker to ensure the system remains sensor-agnostic.
- **Dynamic Plot Management**: 
    - Added ability to create and destroy multiple concurrent plot panels.
    - Added inline title editing (click-to-rename) for plot panels.
- **Variable-Level Control**:
    - Added dropdowns within each plot to dynamically add telemetry variables.
    - Added tag-based removal for variables within a plot's legend.
- **Per-Plot Recording**: Moved recording controls (Play/Stop toggle) into individual plots to allow for selective data logging of specific variable groups.
- **Recording Safeguards**: Implemented UI locking and alerts to prevent plot deletion while an active recording session is running.

## System Monitor & Health
- **Multicore Support**: Expanded CPU monitoring from a single aggregate chart to individual pie charts for Core 0 and Core 1.
- **Advanced Task Manager**: 
    - Expanded task table with Status, Priority, and Core ID.
    - Added visual progress bars for stack usage (Used vs allocated Total) to each task row.
- **Resource Usage Row**: Consolidated Memory and CPU health charts into a single high-density "Resource Usage" row.

## Variable Tuning
- **Live Feedback**: Integrated a "Current Value" display directly into each tuning row, allowing side-by-side comparison between live device state and pending changes.
- **Boolean Support**: Implemented specialized dropdown menus for boolean variables to prevent entry errors.

## Performance & Rendering
- **Buffered History**: Implemented a 50-point rolling buffer to balance high-frequency (20Hz) visual feedback with low browser memory footprint.
- **Rendering Stability**: Fixed Recharts scaling issues by implementing auto-domain calculation and disabling SVG animations for high-rate updates.

