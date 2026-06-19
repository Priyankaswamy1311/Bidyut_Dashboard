# Bidyut Dashboard

A professional, high-performance monitoring and teleoperation dashboard for the Bidyut robotics platform. Built with React, TypeScript, and Tailwind CSS, this project provides a unified interface for managing fleets of Unitree G1 and GO2 robots.

## 🚀 Features

- **Real-time Telemetry:** Monitor battery, power consumption, motor status, and thermal metrics.
- **Teleoperation:** Full 3D/2D control interfaces with PTZ camera controls.
- **Mission Hub:** Schedule, track, and manage complex autonomous missions.
- **Alert Center:** Unified diagnostic and error reporting system.
- **Modular Architecture:** Fully native React components replacing legacy iframe-based HTML modules for improved maintainability.
- **Modern UI:** High-end, grayscale aesthetic using Tailwind CSS for a premium user experience.

## 📁 Project Structure

```
Bidyut_Project/
├── app/
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/   # High-level layout and orchestrator components
│   │   │   └── features/    # Modular UI features (Alerts, Missions, Inspection)
│   │   ├── App.tsx          # Main application entry point
│   │   └── main.tsx         # React DOM renderer
│   ├── public/              # Static assets (images, logos)
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── package.json         # Dependencies and scripts
└── README.md
```

## 🛠️ Technology Stack

- **Frontend Framework:** React 19 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Lucide React (Icons)
- **State Management:** React Hooks
- **Tooling:** ESLint, PostCSS

## ⚙️ Local Development Setup

1. **Install Dependencies**
   Navigate to the `app` directory and install the required Node.js packages:
   ```bash
   cd app
   npm install
   ```

2. **Run the Development Server**
   Start the Vite development server:
   ```bash
   npm run dev
   ```

3. **Access the Dashboard**
   Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

## 🔒 Version Control & Git Best Practices

When pushing this project to GitHub, ensure your `.gitignore` file in the `app` directory includes the following to keep your repository clean:

```gitignore
# Dependencies
node_modules/
dist/

# Environment Variables
.env
.env.local

# Editor files
.vscode/
.DS_Store

# Logs
*.log
```
*(Note: A professional `.gitignore` is already included in the `app/` folder.)*

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
