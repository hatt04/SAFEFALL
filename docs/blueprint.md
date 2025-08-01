# **App Name**: Guardian Angel Vest

## Core Features:

- Live Monitoring Dashboard: Display real-time location data, sensor readings (IMU), and activity status on a web interface.
- Fall Detection: Process IMU sensor data using a pre-trained BiLSTM model to detect falls.
- Obstacle Detection: Employ a YOLOv8 model to identify obstacles in the camera feed, preventing trips and collisions. The app will use its tool and information of common object recognition for indoor navigation, outdoor terrain and weather to offer the best decision.
- Emergency Alerts: Provide immediate alerts and notifications to designated contacts (family, caregivers) upon fall detection or obstacle alerts.
- Human Activity Report: Presents data on detected human activities over time, such as walking, sitting, or resting, to inform on long term trends.
- Remote Management: Enable remote access to system logs, sensor configurations, and activity history.

## Style Guidelines:

- Primary color: Gentle blue (#64B5F6) to evoke trust and calmness, suitable for healthcare applications.
- Background color: Soft, desaturated light blue (#E3F2FD) to provide a clean and non-intrusive backdrop.
- Accent color: Warm orange (#FFAB40) to highlight critical alerts and calls to action.
- Font pairing: 'Inter' (sans-serif) for both body text and headlines. This font is modern and readable, ensuring clarity and ease of use across all interfaces.
- Use clear and universally recognizable icons for navigation, alerts, and data visualization to ensure ease of use.
- Emphasize a clean, intuitive layout with ample spacing for improved readability. Key metrics like location, fall detection status, and battery life should be prominently displayed.