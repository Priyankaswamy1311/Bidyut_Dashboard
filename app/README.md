# Bidyut Dashboard 🤖

A modern, high-end, real-time monitoring and teleoperation dashboard for robotic systems. This application provides a unified interface for managing, monitoring, and controlling advanced robotics platforms such as the **G1 Humanoid Robot** and the **GO2 Quadruped Robot**.

## 🌟 Features

- **Real-Time Monitoring**: View live telemetry, battery status, and mission progress.
- **Role-Based Access**: Specialized interfaces for `Admin` and `Operator` roles with secure authentication.
- **Dynamic 3D Interfaces**: Immersive robotic data visualization.
- **Interactive UI**: Beautiful, dynamic glassmorphism design with responsive particle backgrounds and fluid animations.
- **Teleoperation & Navigation**: Direct control interfaces with joystick integration and path planning.
- **App Store & Plugins**: Seamless deployment of new capabilities and skills to robots.

## 🛠️ Tech Stack

This project is built using modern web development standards to ensure maximum performance and maintainability:

- **Framework**: [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/) for lightning-fast HMR and optimized production builds
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) combined with [Radix UI](https://www.radix-ui.com/) components
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Auth & Database**: [Supabase](https://supabase.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/) & [Three.js](https://threejs.org/) (via React Three Fiber)

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd Bidyut_Project/app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env.local` file in the root directory (`app/`) and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will typically be available at `http://localhost:5173/` or `http://localhost:3002/`.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

## 🔐 Git & Source Control

This project comes pre-configured with a `.gitignore` to prevent sensitive files from being pushed to GitHub.

**Important Files ignored:**
- `node_modules/`: Dependency packages
- `dist/`: Compiled production builds
- `.env`, `.env.local`: Environment variables containing sensitive API keys

**How to push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

---
*Powered by Bidyut*
